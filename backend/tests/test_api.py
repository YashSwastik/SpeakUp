from datetime import datetime, timedelta, timezone
import asyncio
from types import SimpleNamespace

import httpx
from pydantic import SecretStr, ValidationError
import pytest

from app.core.config import Settings
from app.main import create_app


def make_settings(api_key: str | None = "test-gemini-key") -> Settings:
    return Settings(
        gemini_api_key=SecretStr(api_key) if api_key is not None else None,
        gemini_live_model="gemini-4-live",
        frontend_origin="http://localhost:5173",
        environment="test",
        _env_file=None,
    )


def request(app, method: str, path: str, **kwargs):
    async def send_request():
        async with httpx.AsyncClient(
            transport=httpx.ASGITransport(app=app),
            base_url="http://testserver",
        ) as client:
            return await client.request(method, path, **kwargs)

    return asyncio.run(send_request())


def test_health_endpoint_returns_backend_status() -> None:
    response = request(create_app(make_settings(api_key=None)), "GET", "/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "speakup-backend"}


def test_invalid_frontend_origin_is_rejected() -> None:
    with pytest.raises(ValidationError):
        Settings(frontend_origin="https://example.com/private-path", _env_file=None)


def test_missing_api_key_returns_safe_service_unavailable() -> None:
    response = request(create_app(make_settings(api_key=None)), "POST", "/api/voice/session-token")

    assert response.status_code == 503
    assert response.json() == {"detail": "Gemini Live is not configured on this server."}
    assert "test-gemini-key" not in response.text


def test_successful_token_generation_uses_constrained_sdk_request(monkeypatch: pytest.MonkeyPatch) -> None:
    issued = SimpleNamespace(name="auth_tokens/temporary-test-token")
    captured: dict[str, object] = {}

    class FakeAuthTokens:
        def create(self, *, config):
            captured["config"] = config
            return issued

    class FakeClient:
        def __init__(self, *, api_key, http_options):
            captured["api_key"] = api_key
            captured["http_options"] = http_options
            self.auth_tokens = FakeAuthTokens()

        def close(self) -> None:
            captured["closed"] = True

    monkeypatch.setattr("app.services.gemini_live.genai.Client", FakeClient)

    response = request(create_app(make_settings()), "POST", "/api/voice/session-token")

    assert response.status_code == 200
    body = response.json()
    assert body["token"] == issued.name
    assert body["model"] == "gemini-4-live"
    assert body["api_version"] == "v1beta"
    assert "test-gemini-key" not in response.text
    assert set(body) == {"token", "model", "api_version", "expires_at", "new_session_expires_at"}

    config = captured["config"]
    assert captured["api_key"] == "test-gemini-key"
    assert captured["closed"] is True
    assert config.uses == 1
    assert config.live_connect_constraints.model == "gemini-4-live"
    assert config.live_connect_constraints.config.response_modalities == ["AUDIO"]
    assert config.live_connect_constraints.config.session_resumption is not None
    assert captured["http_options"].retry_options.attempts == 1
    assert config.new_session_expire_time <= datetime.now(timezone.utc) + timedelta(minutes=1, seconds=2)
    assert config.expire_time <= datetime.now(timezone.utc) + timedelta(minutes=15, seconds=2)


def test_gemini_authentication_failure_returns_safe_gateway_error(monkeypatch: pytest.MonkeyPatch) -> None:
    class FakeAuthError(Exception):
        code = 403

    class FakeAuthTokens:
        def create(self, *, config):
            raise FakeAuthError("rejected credential test-gemini-key")

    class FakeClient:
        def __init__(self, **_kwargs):
            self.auth_tokens = FakeAuthTokens()

        def close(self) -> None:
            pass

    monkeypatch.setattr("app.services.gemini_live.genai.Client", FakeClient)

    response = request(create_app(make_settings()), "POST", "/api/voice/session-token")

    assert response.status_code == 502
    assert response.json() == {"detail": "Gemini authentication failed. Check the server configuration."}
    assert "test-gemini-key" not in response.text
    assert "rejected credential" not in response.text


def test_token_generation_failure_does_not_expose_provider_error(monkeypatch: pytest.MonkeyPatch) -> None:
    calls = {"count": 0}

    class FakeAuthTokens:
        def create(self, *, config):
            calls["count"] += 1
            raise RuntimeError("provider failure included test-gemini-key")

    class FakeClient:
        def __init__(self, **_kwargs):
            self.auth_tokens = FakeAuthTokens()

        def close(self) -> None:
            pass

    monkeypatch.setattr("app.services.gemini_live.genai.Client", FakeClient)

    response = request(create_app(make_settings()), "POST", "/api/voice/session-token")

    assert response.status_code == 502
    assert response.json() == {"detail": "Unable to create a Gemini Live session token."}
    assert "test-gemini-key" not in response.text
    assert "provider failure" not in response.text
    assert calls["count"] == 1


def test_cors_allows_only_the_configured_frontend_origin() -> None:
    app = create_app(make_settings(api_key=None))
    allowed = request(
        app,
        "OPTIONS",
        "/api/voice/session-token",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
        },
    )
    denied = request(
        app,
        "OPTIONS",
        "/api/voice/session-token",
        headers={
            "Origin": "http://localhost:5174",
            "Access-Control-Request-Method": "POST",
        },
    )

    assert allowed.headers["access-control-allow-origin"] == "http://localhost:5173"
    assert "access-control-allow-origin" not in denied.headers

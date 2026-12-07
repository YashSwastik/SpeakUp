from dataclasses import dataclass
from datetime import datetime, timedelta, timezone

from google import genai
from google.genai import types

from app.core.config import Settings

API_VERSION = "v1beta"
TOKEN_LIFETIME = timedelta(minutes=15)
NEW_SESSION_WINDOW = timedelta(minutes=1)


class GeminiAuthenticationError(Exception):
    """The configured Gemini credential was rejected by Google."""


class GeminiUnavailableError(Exception):
    """Gemini could not issue a token at this time."""


class GeminiTokenGenerationError(Exception):
    """A safe, provider-independent token generation failure."""


@dataclass(frozen=True)
class IssuedSessionToken:
    token: str
    model: str
    api_version: str
    expires_at: datetime
    new_session_expires_at: datetime


class GeminiLiveTokenService:
    """Creates constrained, short-lived tokens for a direct browser Live API connection."""

    def create_session_token(self, settings: Settings) -> IssuedSessionToken:
        api_key = settings.gemini_api_key.get_secret_value().strip() if settings.gemini_api_key else ""
        if not api_key:
            raise GeminiAuthenticationError

        now = datetime.now(timezone.utc)
        expires_at = now + TOKEN_LIFETIME
        new_session_expires_at = now + NEW_SESSION_WINDOW
        client = None
        try:
            client = genai.Client(
                api_key=api_key,
                http_options=types.HttpOptions(
                    api_version=API_VERSION,
                    retry_options=types.HttpRetryOptions(attempts=1),
                ),
            )
            response = client.auth_tokens.create(
                config=types.CreateAuthTokenConfig(
                    uses=1,
                    expire_time=expires_at,
                    new_session_expire_time=new_session_expires_at,
                    live_connect_constraints=types.LiveConnectConstraints(
                        model=settings.gemini_live_model,
                        config=types.LiveConnectConfig(
                            response_modalities=[types.Modality.AUDIO],
                            session_resumption=types.SessionResumptionConfig(),
                        ),
                    ),
                )
            )
        except Exception as exc:
            status_code = getattr(exc, "code", None)
            if status_code in {401, 403}:
                raise GeminiAuthenticationError from None
            if status_code == 429 or (isinstance(status_code, int) and status_code >= 500):
                raise GeminiUnavailableError from None
            raise GeminiTokenGenerationError from None
        finally:
            if client is not None:
                try:
                    client.close()
                except Exception:
                    # Closing transport resources must not expose provider details.
                    pass

        token_name = getattr(response, "name", None)
        if not isinstance(token_name, str) or not token_name:
            raise GeminiTokenGenerationError

        return IssuedSessionToken(
            token=token_name,
            model=settings.gemini_live_model,
            api_version=API_VERSION,
            expires_at=expires_at,
            new_session_expires_at=new_session_expires_at,
        )

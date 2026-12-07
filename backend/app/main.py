import logging
from contextlib import asynccontextmanager
from collections.abc import AsyncIterator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import health, voice
from app.core.config import Settings, get_settings

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    logger.warning(
        "Development-only endpoint enabled: /api/voice/session-token has no user authentication "
        "or rate limiting. Do not expose it publicly."
    )
    yield


def create_app(settings: Settings | None = None) -> FastAPI:
    app_settings = settings or get_settings()
    app = FastAPI(
        title="SpeakUp API",
        version="0.1.0",
        lifespan=lifespan,
        description=(
            "SpeakUp backend foundation. The unauthenticated token endpoint is for local development only; "
            "add user authentication and rate limiting before any public deployment."
        ),
    )
    app.state.settings = app_settings
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[app_settings.frontend_origin],
        allow_credentials=False,
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type"],
    )
    app.include_router(health.router, prefix="/api")
    app.include_router(voice.router, prefix="/api")

    return app


app = create_app()

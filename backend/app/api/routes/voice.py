import logging
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel
from starlette.concurrency import run_in_threadpool

from app.core.config import Settings
from app.services.gemini_live import (
    GeminiAuthenticationError,
    GeminiLiveTokenService,
    GeminiTokenGenerationError,
    GeminiUnavailableError,
)

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/voice", tags=["voice"])


class SessionTokenResponse(BaseModel):
    token: str
    model: str
    api_version: str
    expires_at: datetime
    new_session_expires_at: datetime


def get_settings(request: Request) -> Settings:
    return request.app.state.settings


def get_token_service() -> GeminiLiveTokenService:
    return GeminiLiveTokenService()


@router.post("/session-token", response_model=SessionTokenResponse)
async def create_session_token(
    settings: Settings = Depends(get_settings),
    token_service: GeminiLiveTokenService = Depends(get_token_service),
) -> SessionTokenResponse:
    api_key = settings.gemini_api_key.get_secret_value().strip() if settings.gemini_api_key else ""
    if not api_key:
        raise HTTPException(status_code=503, detail="Gemini Live is not configured on this server.")

    try:
        result = await run_in_threadpool(token_service.create_session_token, settings)
    except GeminiAuthenticationError:
        logger.warning("Gemini rejected the configured server credential.")
        raise HTTPException(status_code=502, detail="Gemini authentication failed. Check the server configuration.") from None
    except GeminiUnavailableError:
        logger.warning("Gemini token service is temporarily unavailable.")
        raise HTTPException(status_code=503, detail="Gemini token service is temporarily unavailable.") from None
    except GeminiTokenGenerationError:
        logger.warning("Gemini Live token generation failed.")
        raise HTTPException(status_code=502, detail="Unable to create a Gemini Live session token.") from None
    except Exception as exc:
        logger.error("Unexpected token endpoint failure (%s).", type(exc).__name__)
        raise HTTPException(status_code=500, detail="An unexpected server error occurred.") from None

    return SessionTokenResponse(
        token=result.token,
        model=result.model,
        api_version=result.api_version,
        expires_at=result.expires_at,
        new_session_expires_at=result.new_session_expires_at,
    )

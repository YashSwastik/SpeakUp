# SpeakUp backend

FastAPI foundation for the SpeakUp web application. The token endpoint issues a one-use, short-lived Gemini Live API token so a future browser client can connect directly to Google's Live API WebSocket. FastAPI does not proxy audio.

## Requirements

- Python 3.11 or newer
- A Google AI Studio API key for manually exercising token creation (automated tests use a mocked SDK and need no key)

The default model is `gemini-4-live`. Confirm that this model is enabled for your Google AI Studio project before requesting a token; model availability is controlled by Google and the account.

## Windows PowerShell setup

Run these commands from the repository root:

```powershell
Set-Location .\backend
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
Copy-Item .env.example .env
notepad .env
```

In `.env`, replace `GEMINI_API_KEY` with your Google AI Studio key. Keep `.env` local; it is excluded by `backend/.gitignore` and the repository `.gitignore`.

If PowerShell blocks activation in the current terminal, allow it for that process and activate again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

## Run the API

```powershell
python -m uvicorn app.main:app --reload
```

- Health check: <http://localhost:8000/api/health>
- Swagger UI: <http://localhost:8000/docs>
- OpenAPI JSON: <http://localhost:8000/openapi.json>

To open Swagger UI from another PowerShell window:

```powershell
Start-Process http://localhost:8000/docs
```

## Run tests

From `backend/` with the virtual environment active:

```powershell
python -m pytest -q -p no:cacheprovider .\tests
```

Tests mock the Google SDK. They do not need a real API key and do not make Gemini requests.

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | unset | Permanent server-side Google AI Studio key. Never return this to the browser. |
| `GEMINI_LIVE_MODEL` | `gemini-4-live` | Model constrained into the Live token. Verify project availability. |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | The single origin allowed by CORS. |
| `ENVIRONMENT` | `development` | Environment label for deployment configuration. |

## Endpoints

- `GET /api/health` returns backend status.
- `POST /api/voice/session-token` requests a 15-minute token, limited to one new session, with a one-minute new-session window. The token constrains model, audio responses, and session resumption. The response includes only the temporary token and connection metadata.

The token endpoint is **development-only**. It currently has no user authentication or rate limiting. Add both before exposing it publicly. CORS is not authentication. The SDK retry policy is set to one attempt, so one endpoint request makes at most one token-generation call. A missing API key returns `503`; provider failures use safe messages and do not include credentials or provider stack traces.

## Google documentation

- [Gemini Live API ephemeral tokens](https://ai.google.dev/gemini-api/docs/live-api/ephemeral-tokens)
- [Google Gen AI Python SDK](https://googleapis.github.io/python-genai/)

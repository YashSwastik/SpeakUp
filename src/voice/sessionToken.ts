export type SessionToken = {
  token: string
  model: string
  api_version: string
}

export class VoiceSetupError extends Error {}

export async function requestSessionToken(fetcher: typeof fetch = fetch): Promise<SessionToken> {
  let response: Response
  try {
    response = await fetcher('http://localhost:8000/api/voice/session-token', { method: 'POST' })
  } catch {
    throw new VoiceSetupError('We could not reach SpeakUp. Check that the local backend is running and try again.')
  }
  if (!response.ok) {
    let message = 'We could not prepare your conversation. Please try again.'
    try {
      const body = await response.json() as { detail?: unknown }
      if (typeof body.detail === 'string' && body.detail.length < 200) message = body.detail
    } catch { /* Keep the safe default when the response is not JSON. */ }
    throw new VoiceSetupError(message)
  }
  const data = await response.json() as Partial<SessionToken>
  if (typeof data.token !== 'string' || !data.token || typeof data.model !== 'string' || data.api_version !== 'v1beta') {
    throw new VoiceSetupError('The session service returned an invalid connection configuration.')
  }
  return { token: data.token, model: data.model, api_version: data.api_version }
}

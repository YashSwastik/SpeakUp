import type { LiveCallbacks, LiveConnectConfig, Modality, Session } from '@google/genai'
import type { SessionToken } from './sessionToken'

export type LiveSessionConnector = (
  token: string,
  model: string,
  apiVersion: string,
  config: LiveConnectConfig,
  callbacks: LiveCallbacks,
) => Promise<Session>

const sdkConnector: LiveSessionConnector = async (token, model, apiVersion, config, callbacks) => {
  const { GoogleGenAI } = await import('@google/genai')
  const client = new GoogleGenAI({ apiKey: token, httpOptions: { apiVersion } })
  return client.live.connect({ model, config, callbacks })
}

export function connectLiveSession(
  token: SessionToken,
  instructions: string,
  resumptionHandle: string | undefined,
  callbacks: LiveCallbacks,
  connector: LiveSessionConnector = sdkConnector,
): Promise<Session> {
  return connector(token.token, token.model, token.api_version, {
    responseModalities: ['AUDIO' as Modality],
    systemInstruction: instructions,
    inputAudioTranscription: {},
    outputAudioTranscription: {},
    sessionResumption: resumptionHandle ? { handle: resumptionHandle } : {},
  }, callbacks)
}

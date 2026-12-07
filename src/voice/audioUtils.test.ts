import { describe, expect, it } from 'vitest'
import { decodeBase64, encodeBase64, pcm16ToFloat32 } from './audioUtils'
import { connectLiveSession, type LiveSessionConnector } from './liveSession'
import { requestSessionToken } from './sessionToken'

describe('PCM audio utilities', () => {
  it('decodes little-endian PCM16 into normalized samples', () => {
    const bytes = new Uint8Array([0x00, 0x80, 0xff, 0x7f, 0x00, 0x00])
    expect(Array.from(pcm16ToFloat32(bytes.buffer))).toEqual([-1, 1, 0])
  })

  it('encodes and decodes base64 audio bytes without changing them', () => {
    const bytes = new Uint8Array([0, 1, 127, 128, 255])
    expect(Array.from(new Uint8Array(decodeBase64(encodeBase64(bytes.buffer))))).toEqual(Array.from(bytes))
  })
})

describe('ephemeral session-token request', () => {
  it('uses the local backend endpoint and validates the safe connection fields', async () => {
    let requestedUrl = ''
    let requestedMethod = ''
    const fetcher = async (input: RequestInfo | URL, init?: RequestInit) => {
      requestedUrl = String(input)
      requestedMethod = init?.method ?? ''
      return new Response(JSON.stringify({ token: 'temporary-session-token', model: 'gemini-4-live', api_version: 'v1beta' }), { status: 200 })
    }
    await expect(requestSessionToken(fetcher)).resolves.toEqual({ token: 'temporary-session-token', model: 'gemini-4-live', api_version: 'v1beta' })
    expect(requestedUrl).toContain('/api/voice/session-token')
    expect(requestedMethod).toBe('POST')
  })

  it('rejects unsafe or incompatible configuration without surfacing response credentials', async () => {
    const fetcher = async () => new Response(JSON.stringify({ token: 'do-not-use', model: 'gemini-other', api_version: 'v1' }), { status: 200 })
    await expect(requestSessionToken(fetcher)).rejects.toThrow('invalid connection configuration')
  })

  it('shows a safe error on a failed token request', async () => {
    const fetcher = async () => new Response(JSON.stringify({ detail: 'Gemini authentication failed. Check the server configuration.' }), { status: 502 })
    await expect(requestSessionToken(fetcher)).rejects.toThrow('Gemini authentication failed')
  })
})

describe('Gemini Live connection', () => {
  it('passes only the temporary token and constrained Live configuration to the SDK connector', async () => {
    let received: Parameters<LiveSessionConnector> | undefined
    const connector: LiveSessionConnector = async (...args) => {
      received = args
      return { close: () => undefined } as never
    }
    const callbacks = { onmessage: () => undefined }
    await connectLiveSession({ token: 'temporary-token', model: 'gemini-4-live', api_version: 'v1beta' }, 'coach instruction', undefined, callbacks, connector)
    expect(received?.[0]).toBe('temporary-token')
    expect(received?.[1]).toBe('gemini-4-live')
    expect(received?.[2]).toBe('v1beta')
    expect(received?.[3]).toMatchObject({ responseModalities: ['AUDIO'], sessionResumption: {}, inputAudioTranscription: {}, outputAudioTranscription: {} })
    expect(received?.[4]).toBe(callbacks)
  })

  it('surfaces SDK connection failures to the session UI for safe handling', async () => {
    const connector: LiveSessionConnector = async () => { throw new Error('connection failed') }
    await expect(connectLiveSession({ token: 'temporary-token', model: 'gemini-4-live', api_version: 'v1beta' }, 'coach', undefined, { onmessage: () => undefined }, connector)).rejects.toThrow('connection failed')
  })
})

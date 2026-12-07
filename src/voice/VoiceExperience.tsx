import { useCallback, useEffect, useRef, useState } from 'react'
import type { LiveServerMessage, Session } from '@google/genai'
import { ArrowLeft, Mic, MicOff, Radio, RotateCcw, Square } from 'lucide-react'
import { Link } from 'react-router-dom'
import { decodeBase64, encodeBase64, INPUT_SAMPLE_RATE, OUTPUT_SAMPLE_RATE, pcm16ToFloat32 } from './audioUtils'
import { requestSessionToken, VoiceSetupError } from './sessionToken'
import { connectLiveSession } from './liveSession'
import './voice.css'

type Phase = 'intro' | 'connecting' | 'active' | 'error' | 'ended'
type Line = { speaker: 'You' | 'SpeakUp'; text: string }

const coachInstruction = `You are SpeakUp, a friendly and patient English-speaking coach. Have a natural, supportive conversation in clear accessible English. Ask one conversational question at a time. Encourage complete sentences and give the learner time to finish without unnecessary interruption. Never embarrass or pressure the learner. Do not claim to provide official CEFR certification or measure pronunciation accuracy from a transcript. Begin with a brief warm greeting and one simple open question. Keep each response concise.`

function safeError(error: unknown): string {
  if (error instanceof DOMException && error.name === 'NotAllowedError') return 'Microphone access was denied. Allow microphone access in your browser settings, then try again.'
  if (error instanceof DOMException && error.name === 'NotFoundError') return 'No microphone was found. Connect a microphone and try again.'
  if (error instanceof DOMException && error.name === 'NotReadableError') return 'Your microphone is already in use by another application. Close it and try again.'
  if (error instanceof DOMException && error.name === 'SecurityError') return 'Microphone access requires a secure page. Use localhost or HTTPS, then try again.'
  if (error instanceof VoiceSetupError) return error.message
  return 'The conversation could not connect. Please try again.'
}

export function VoiceExperience() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [status, setStatus] = useState('Preparing your conversation')
  const [error, setError] = useState('')
  const [lines, setLines] = useState<Line[]>([])
  const [resumableHandle, setResumableHandle] = useState<string | undefined>()
  const sessionRef = useRef<Session | null>(null)
  const micContextRef = useRef<AudioContext | null>(null)
  const playbackContextRef = useRef<AudioContext | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const workletRef = useRef<AudioWorkletNode | null>(null)
  const playbackSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set())
  const playbackTimeRef = useRef(0)
  const busyRef = useRef(false)
  const aliveRef = useRef(true)

  const clearPlayback = useCallback(() => {
    for (const source of playbackSourcesRef.current) {
      try { source.stop() } catch { /* Already stopped. */ }
    }
    playbackSourcesRef.current.clear()
    const context = playbackContextRef.current
    playbackTimeRef.current = context?.currentTime ?? 0
  }, [])

  const cleanup = useCallback(async (closeSession = true) => {
    clearPlayback()
    if (workletRef.current) {
      workletRef.current.port.onmessage = null
      workletRef.current.port.close()
      workletRef.current.disconnect()
      workletRef.current = null
    }
    sourceRef.current?.disconnect()
    sourceRef.current = null
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (closeSession) {
      try { sessionRef.current?.close() } catch { /* Connection may already be closed. */ }
      sessionRef.current = null
    }
    const contexts = [micContextRef.current, playbackContextRef.current]
    micContextRef.current = null
    playbackContextRef.current = null
    await Promise.all(contexts.map(async (context) => {
      if (context && context.state !== 'closed') {
        try { await context.close() } catch { /* Context may already be closing. */ }
      }
    }))
  }, [clearPlayback])

  useEffect(() => {
    aliveRef.current = true
    return () => {
      aliveRef.current = false
      void cleanup()
    }
  }, [cleanup])

  const appendTranscript = useCallback((speaker: Line['speaker'], text: string) => {
    const cleaned = text.trim()
    if (!cleaned) return
    setLines((current) => {
      const last = current[current.length - 1]
      if (last?.speaker === speaker) return [...current.slice(0, -1), { speaker, text: `${last.text}${cleaned}` }]
      return [...current, { speaker, text: cleaned }]
    })
  }, [])

  const playAudio = useCallback((base64: string) => {
    const context = playbackContextRef.current
    if (!context || context.state !== 'running') return
    const samples = pcm16ToFloat32(decodeBase64(base64))
    if (!samples.length) return
    const buffer = context.createBuffer(1, samples.length, OUTPUT_SAMPLE_RATE)
    buffer.copyToChannel(new Float32Array(samples), 0)
    const source = context.createBufferSource()
    source.buffer = buffer
    source.connect(context.destination)
    const startAt = Math.max(context.currentTime + 0.025, playbackTimeRef.current)
    playbackTimeRef.current = startAt + buffer.duration
    playbackSourcesRef.current.add(source)
    source.onended = () => playbackSourcesRef.current.delete(source)
    source.start(startAt)
  }, [])

  const handleMessage = useCallback((message: LiveServerMessage) => {
    if (!aliveRef.current) return
    if (message.sessionResumptionUpdate?.resumable && message.sessionResumptionUpdate.newHandle) {
      setResumableHandle(message.sessionResumptionUpdate.newHandle)
    }
    const content = message.serverContent
    if (content?.interrupted) {
      clearPlayback()
      setStatus('Listening to you')
    }
    if (content?.inputTranscription?.text) appendTranscript('You', content.inputTranscription.text)
    if (content?.outputTranscription?.text) appendTranscript('SpeakUp', content.outputTranscription.text)
    for (const part of content?.modelTurn?.parts ?? []) {
      const data = part.inlineData?.data
      if (data) {
        try {
          playAudio(data)
        } catch {
          busyRef.current = false
          setError('Audio playback was interrupted. You can try starting a new conversation.')
          setPhase('error')
          void cleanup()
          return
        }
      }
    }
    if (content?.turnComplete) setStatus('Listening to you')
    else if (content?.modelTurn) setStatus('SpeakUp is speaking')
    else if (content?.inputTranscription) setStatus('Listening to you')
  }, [appendTranscript, clearPlayback, cleanup, playAudio])

  const start = useCallback(async () => {
    if (busyRef.current || !aliveRef.current) return
    busyRef.current = true
    setError('')
    setLines([])
    setPhase('connecting')
    setStatus('Requesting microphone access')
    try {
      if (!navigator.mediaDevices?.getUserMedia || !('AudioWorkletNode' in window)) {
        throw new Error('This browser does not support live microphone conversations. Try a current version of Chrome, Edge or Safari.')
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
      if (!aliveRef.current || !busyRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      streamRef.current = stream
      const AudioContextConstructor = window.AudioContext
      let micContext: AudioContext
      try {
        micContext = new AudioContextConstructor({ sampleRate: INPUT_SAMPLE_RATE })
      } catch {
        micContext = new AudioContextConstructor()
      }
      micContextRef.current = micContext
      const playbackContext = new AudioContextConstructor()
      playbackContextRef.current = playbackContext
      await Promise.all([micContext.resume(), playbackContext.resume()])
      await micContext.audioWorklet.addModule('/audio-capture.worklet.js')
      if (!aliveRef.current || !busyRef.current) return

      setStatus('Connecting to your speaking coach')
      const config = await requestSessionToken()
      if (!aliveRef.current || !busyRef.current) return
      const session = await connectLiveSession(config, coachInstruction, resumableHandle, {
          onopen: () => {
            if (!aliveRef.current) return
            setPhase('active')
            setStatus('Listening to you')
          },
          onmessage: handleMessage,
          onerror: () => {
            if (!aliveRef.current) return
            setError('The connection was interrupted. You can try starting a new conversation.')
            setPhase('error')
            busyRef.current = false
            void cleanup()
          },
          onclose: () => {
            sessionRef.current = null
            if (!aliveRef.current || phase === 'ended') return
            if (busyRef.current) {
              setError('The connection ended unexpectedly. Try again to start a new conversation.')
              setPhase('error')
              busyRef.current = false
              void cleanup(false)
            }
          },
      })
      if (!aliveRef.current || !busyRef.current) {
        session.close()
        return
      }
      sessionRef.current = session
      session.sendClientContent({ turns: [{ role: 'user', parts: [{ text: 'Please begin the speaking practice with your warm greeting and one simple, open question.' }] }], turnComplete: true })
      const source = micContext.createMediaStreamSource(stream)
      const worklet = new AudioWorkletNode(micContext, 'speakup-capture', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1], channelCount: 1 })
      sourceRef.current = source
      workletRef.current = worklet
      worklet.port.onmessage = (event: MessageEvent<ArrayBuffer>) => {
        if (busyRef.current && sessionRef.current === session) {
          try {
            session.sendRealtimeInput({ audio: { data: encodeBase64(event.data), mimeType: `audio/pcm;rate=${INPUT_SAMPLE_RATE}` } })
          } catch {
            if (!busyRef.current) return
            busyRef.current = false
            setError('The connection was interrupted. You can try starting a new conversation.')
            setPhase('error')
            void cleanup()
          }
        }
      }
      source.connect(worklet)
      worklet.connect(micContext.destination)
    } catch (caught) {
      await cleanup()
      if (aliveRef.current) {
        setError(safeError(caught))
        setPhase('error')
      }
      busyRef.current = false
    }
  }, [cleanup, handleMessage, phase, resumableHandle])

  const stop = useCallback(async () => {
    if (!busyRef.current && phase !== 'active' && phase !== 'connecting') return
    busyRef.current = false
    await cleanup()
    if (aliveRef.current) {
      setResumableHandle(undefined)
      setStatus('Conversation ended')
      setPhase('ended')
    }
  }, [cleanup, phase])

  const active = phase === 'active'
  const connecting = phase === 'connecting'

  return (
    <main className="onboarding-page voice-page">
      <header className="onboarding-topbar">
        <Link className="onboarding-wordmark" to="/">speakup<span>.</span></Link>
        <span className="onboarding-topnote">YOUR SPEAKING PRACTICE</span>
        <Link className="onboarding-exit" to="/onboarding"><ArrowLeft size={14} aria-hidden="true" /> Your summary</Link>
      </header>

      <section className="voice-content" aria-labelledby="voice-heading">
        <p className="onboarding-eyebrow"><span /> SPOKEN CONVERSATION</p>
        {phase === 'intro' && <>
          <h1 id="voice-heading">A conversation,<br /><em>at your own pace.</em></h1>
          <p className="voice-description">Meet your SpeakUp coach in a short, natural English conversation. Find a quiet place and speak as you normally would. You can stop whenever you like.</p>
          <p className="voice-private-note"><Mic size={15} aria-hidden="true" /> Your microphone is only requested when you begin.</p>
          <button className="voice-primary" onClick={() => void start()}><Mic size={16} aria-hidden="true" /> Start conversation</button>
        </>}
        {connecting && <div className="voice-state" role="status" aria-live="polite"><span className="voice-state-mark is-pulsing"><Radio size={19} /></span><h1 id="voice-heading">Getting things ready.</h1><p>{status}</p><button className="voice-secondary" onClick={() => void stop()}><Square size={14} /> Cancel</button></div>}
        {active && <div className="voice-session">
          <div className="voice-session-heading"><div><span className="voice-live-mark" /> LIVE CONVERSATION</div><p>{status}</p></div>
          <h1 id="voice-heading" className="voice-session-title">Take your time.<br /><em>We’re listening.</em></h1>
          <div className="voice-wave" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="voice-transcript" aria-live="polite" aria-label="Conversation transcript">
            {lines.length === 0 ? <p className="voice-transcript-empty">Your conversation will appear here when transcription is available.</p> : lines.map((line, index) => <p className={`voice-line voice-line-${line.speaker === 'You' ? 'user' : 'coach'}`} key={`${index}-${line.speaker}`}><span>{line.speaker}</span>{line.text}</p>)}
          </div>
          <div className="voice-controls"><span><Mic size={15} /> Microphone on</span><button className="voice-stop" onClick={() => void stop()}><Square size={14} /> Stop conversation</button></div>
        </div>}
        {phase === 'error' && <div className="voice-state" role="alert"><span className="voice-state-mark"><MicOff size={19} /></span><h1 id="voice-heading">Let’s try that again.</h1><p>{error}</p><button className="voice-primary" onClick={() => void start()}><RotateCcw size={15} /> Try again</button><Link className="assessment-back-link" to="/onboarding">Return to your summary</Link></div>}
        {phase === 'ended' && <div className="voice-state"><span className="voice-state-mark"><Mic size={19} /></span><h1 id="voice-heading">Thank you for speaking.</h1><p>Your conversation has ended. No score or proficiency result has been generated.</p><button className="voice-primary" onClick={() => { setPhase('intro'); setStatus('Preparing your conversation') }}>Start a new conversation</button><Link className="assessment-back-link" to="/onboarding">Return to your summary</Link></div>}
      </section>
      <footer className="onboarding-footer"><span>SPEAK A LITTLE. GROW A LOT.</span><span>YOUR PACE, YOUR VOICE.</span></footer>
    </main>
  )
}

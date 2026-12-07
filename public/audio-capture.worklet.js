class SpeakUpCaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super()
    this.ratio = sampleRate / 16000
    this.position = 0
    this.previous = 0
    this.hasPrevious = false
    this.chunk = []
  }

  process(inputs) {
    const channels = inputs[0]
    if (!channels || channels.length === 0 || channels[0].length === 0) return true
    const frames = channels[0].length
    for (let i = 0; i < frames; i += 1) {
      let sample = 0
      for (const channel of channels) sample += channel[i] || 0
      sample /= channels.length
      if (!this.hasPrevious) {
        this.previous = sample
        this.hasPrevious = true
        continue
      }
      while (this.position <= 1) {
        const interpolated = this.previous + (sample - this.previous) * this.position
        const clamped = Math.max(-1, Math.min(1, interpolated))
        this.chunk.push(clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767))
        this.position += this.ratio
      }
      this.position -= 1
      this.previous = sample
      if (this.chunk.length >= 1600) this.flush()
    }
    return true
  }

  flush() {
    const pcm = new Int16Array(this.chunk)
    this.port.postMessage(pcm.buffer, [pcm.buffer])
    this.chunk = []
  }
}

registerProcessor('speakup-capture', SpeakUpCaptureProcessor)

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Mic } from 'lucide-react'
import { Link } from 'react-router-dom'

const bars = [10, 19, 13, 28, 17, 34, 20, 13, 25, 38, 18, 27, 14, 32, 20, 11, 24, 36, 16, 28, 13, 20, 31, 15, 24, 11, 35, 19, 27, 14, 22, 10, 30, 17, 25, 12, 20, 33, 15, 27, 11, 22]

export function ConversationPreview() {
  return (
    <div className="session-preview" aria-label="Preview of a speaking practice session">
      <div className="session-topline">
        <div className="session-label"><span className="live-dot" /> SPEAKING SESSION</div>
        <span className="session-menu-mark" aria-hidden="true">···</span>
      </div>
      <div className="session-topic"><span>EVERYDAY CONVERSATION</span><span className="session-time">04:32</span></div>
      <div className="transcript">
        <div className="speaker-line"><span className="speaker-mark ai-mark">S</span><span>SpeakUp</span><span className="speaker-time">now</span></div>
        <p>Tell me about a place you’ve always wanted to visit. What draws you to it?</p>
        <div className="speaker-line user-line"><span className="speaker-mark user-mark">Y</span><span>You</span><span className="speaker-time">just now</span></div>
        <p className="user-words">I’d love to visit Kyoto in spring. I think the quiet gardens and the old streets would be so beautiful.</p>
      </div>
      <div className="session-controls">
        <div className="waveform" aria-label="Audio waveform illustration" role="img">{bars.map((height, index) => <span key={index} style={{ height: `${height}px` }} />)}</div>
        <span className="mic-control" aria-hidden="true"><Mic size={19} /></span>
      </div>
      <div className="session-foot"><span><span className="record-dot" /> Your turn to speak</span><span className="preview-state">VOICE PREVIEW</span></div>
    </div>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="hero-section" id="top">
      <div className="hero-inner">
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
          <p className="eyebrow"><span className="eyebrow-rule" /> A SPEAKING COACH THAT LISTENS</p>
          <h1>Find your voice.<br /><em>Express yourself.</em></h1>
          <p className="hero-description">Build confidence, improve your fluency, and become a better speaker through natural conversations with your personal AI speaking coach.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/onboarding">Start speaking <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <a className="text-link" href="#how-it-works">Explore how it works <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: reduceMotion ? 0 : 0.12, ease: 'easeOut' }}>
          <div className="visual-note"><span>01 / A MOMENT TO PRACTISE</span><span>ENGLISH · OPEN CONVERSATION</span></div>
          <ConversationPreview />
          <p className="visual-caption">A little practice changes the way you show up.</p>
        </motion.div>
      </div>
      <div className="hero-bottom"><span>MADE FOR THE MOMENTS THAT MATTER</span><span className="hero-bottom-line" /><span>01 — 09</span></div>
    </section>
  )
}

import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export function ProductDemo() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="demo-section section-pad" aria-labelledby="demo-title">
      <div className="section-kicker"><span>SMALL MOMENTS, REAL PROGRESS</span><span>03 — 09</span></div>
      <div className="demo-heading-row">
        <div><p className="eyebrow"><span className="eyebrow-rule" /> A GENTLER WAY TO GET BETTER</p><h2 id="demo-title">Keep the conversation.<br /><em>Take the learning with you.</em></h2></div>
        <p className="demo-intro">Speak freely. Get thoughtful guidance that helps you say what you mean, more clearly.</p>
      </div>
      <motion.div className="demo-interface" initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .6 }}>
        <div className="demo-sidebar">
          <span className="demo-session-number">SESSION 01</span>
          <div className="demo-sidebar-title"><MessageCircle size={17} strokeWidth={1.5} /><span>Open conversation</span></div>
          <div className="demo-sidebar-meta"><span className="live-dot" /> IN PROGRESS</div>
          <div className="demo-sidebar-bottom"><span>Practice makes space<br />for confidence.</span><span>04:32 MIN</span></div>
        </div>
        <div className="demo-conversation">
          <div className="demo-conversation-head"><span>YOUR CONVERSATION</span><span>EVERYDAY · LEADERSHIP</span></div>
          <div className="demo-turn ai-turn"><div className="demo-avatar">S</div><div><span className="turn-label">SPEAKUP <span>· 10:42 AM</span></span><p>What do you think makes someone a good leader?</p></div></div>
          <div className="demo-turn user-turn"><div className="demo-avatar user-avatar">Y</div><div><span className="turn-label">YOU <span>· 10:43 AM</span></span><p>I think a good leader should understand their team and... um... motivate everyone.</p><span className="filler-note">A MOMENT OF HESITATION</span></div></div>
          <div className="feedback-note"><div className="feedback-icon"><Check size={15} /></div><div><span className="feedback-label">A CLEARER WAY TO SAY IT</span><p>Try: “A good leader understands their team and motivates everyone.”</p></div><ArrowRight className="feedback-arrow" size={17} aria-hidden="true" /></div>
        </div>
      </motion.div>
      <p className="demo-disclaimer">Example feedback shown for illustration. Audio-based pronunciation coaching is a future product capability.</p>
    </section>
  )
}

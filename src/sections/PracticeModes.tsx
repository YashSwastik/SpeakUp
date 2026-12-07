import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const modes = [
  { number: '01', title: 'Everyday conversations', detail: 'Find ease in the conversations that make up your day.', tag: 'DAILY LIFE' },
  { number: '02', title: 'Interview preparation', detail: 'Shape thoughtful answers and speak to your strengths.', tag: 'CAREER' },
  { number: '03', title: 'Presentations & public speaking', detail: 'Organize your thoughts and deliver them with clarity.', tag: 'ON STAGE' },
  { number: '04', title: 'Discussions & debates', detail: 'Share your perspective and respond with confidence.', tag: 'EXCHANGE' },
]

export function PracticeModes() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="practice-section section-pad" id="practice" aria-labelledby="practice-title">
      <div className="section-kicker"><span>FIND YOUR REASON TO SPEAK</span><span>05 — 09</span></div>
      <div className="practice-header"><div><p className="eyebrow"><span className="eyebrow-rule" /> YOUR WORLD, YOUR WORDS</p><h2 id="practice-title">Make room for<br /><em>what you want to say.</em></h2></div><p>Choose a place to begin. There’s no perfect starting point, only the next conversation.</p></div>
      <div className="mode-list">
        {modes.map((mode, index) => (
          <motion.div className="mode-row" key={mode.number} initial={reduceMotion ? false : { opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .4, delay: reduceMotion ? 0 : index * .05 }}>
            <span className="mode-number">{mode.number}</span>
            <div className="mode-copy"><span className="mode-tag">{mode.tag}</span><h3>{mode.title}</h3></div>
            <p className="mode-detail">{mode.detail}</p>
            <ArrowUpRight className="mode-arrow" size={18} strokeWidth={1.4} aria-hidden="true" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

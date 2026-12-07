import { ArrowRight, Target, MessageCircle, RefreshCw } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const steps = [
  { number: '01', title: 'Choose your goal.', body: 'Pick a conversation and a reason to begin.', icon: Target },
  { number: '02', title: 'Start speaking.', body: 'Find your words in a natural, low-pressure exchange.', icon: MessageCircle },
  { number: '03', title: 'Improve continuously.', body: 'Take small, useful lessons into your next conversation.', icon: RefreshCw },
]

export function HowItWorks() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="how-section section-pad" id="how-it-works" aria-labelledby="how-title">
      <div className="section-kicker"><span>ONE CONVERSATION AT A TIME</span><span>06 — 09</span></div>
      <div className="how-heading"><div><p className="eyebrow"><span className="eyebrow-rule" /> A SIMPLE PLACE TO START</p><h2 id="how-title">Progress sounds<br /><em>like you.</em></h2></div><p>Confidence isn’t built all at once. It grows each time you choose to speak.</p></div>
      <div className="steps-list">
        {steps.map(({ number, title, body, icon: Icon }, index) => (
          <motion.article className="step-item" key={number} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .45, delay: reduceMotion ? 0 : index * .07 }}>
            <span className="step-number">{number}</span><div className="step-icon"><Icon size={20} strokeWidth={1.4} aria-hidden="true" /></div><div className="step-copy"><h3>{title}</h3><p>{body}</p></div><ArrowRight className="step-arrow" size={17} aria-hidden="true" />
          </motion.article>
        ))}
      </div>
    </section>
  )
}

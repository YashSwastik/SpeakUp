import { AudioLines, Compass, MessageCircle, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const features = [
  { number: '01', title: 'Real conversations', description: 'Practise with open-ended conversations that move at your pace and meet you where you are.', icon: MessageCircle, note: 'SPEAK NATURALLY' },
  { number: '02', title: 'Intelligent feedback', description: 'Get kind, practical suggestions that help make your meaning clearer without interrupting your flow.', icon: Sparkles, note: 'LEARN IN THE MOMENT' },
  { number: '03', title: 'Pronunciation practice', description: 'Build clarity and be understood with audio-based guidance that respects the way you speak.', icon: AudioLines, note: 'CLARITY OVER ACCENT' },
  { number: '04', title: 'Personalized improvement', description: 'Focus your practice on the goals and communication habits that matter to you.', icon: Compass, note: 'A PATH THAT IS YOURS' },
]

export function Features() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="features-section section-pad" id="features" aria-labelledby="features-title">
      <div className="section-kicker"><span>THE WAY FORWARD, AT YOUR PACE</span><span>04 — 09</span></div>
      <div className="features-intro">
        <div><p className="eyebrow"><span className="eyebrow-rule" /> PRACTICE WITH PURPOSE</p><h2 id="features-title">More than words.<br /><em>A way to feel heard.</em></h2></div>
        <p>Build the habits behind confident communication, one conversation at a time.</p>
      </div>
      <div className="feature-list">
        {features.map(({ number, title, description, icon: Icon, note }, index) => (
          <motion.article className="feature-item" key={number} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: reduceMotion ? 0 : index * .06 }}>
            <span className="feature-number">{number}</span>
            <div className="feature-title"><Icon size={19} strokeWidth={1.5} aria-hidden="true" /><h3>{title}</h3></div>
            <p className="feature-description">{description}</p>
            <span className="feature-note">{note}</span>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

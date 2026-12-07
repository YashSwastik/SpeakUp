import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function FinalCTA() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="final-cta section-pad" aria-labelledby="cta-title">
      <motion.div className="cta-inner" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .55 }}>
        <p className="eyebrow"><span className="eyebrow-rule" /> TAKE THE FIRST STEP</p>
        <h2 id="cta-title">Your next conversation<br /><em>starts here.</em></h2>
        <p className="cta-description">Speak a little every day. Become a more confident version of yourself.</p>
        <Link className="button button-light" to="/onboarding">Start speaking <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </motion.div>
      <span className="cta-index" aria-hidden="true">S / 01</span>
    </section>
  )
}

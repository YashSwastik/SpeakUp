import { motion, useReducedMotion } from 'framer-motion'

const challenges = [
  'The right words feel just out of reach.',
  'A pause turns into a moment of doubt.',
  'Every sentence becomes something to second-guess.',
  'You know more than you feel able to say.',
]

export function Problem() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="problem-section section-pad" id="about" aria-labelledby="problem-title">
      <div className="section-kicker"><span>THE SPACE BETWEEN KNOWING & SPEAKING</span><span>02 — 09</span></div>
      <div className="problem-layout">
        <motion.div className="problem-heading" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .55 }}>
          <p className="eyebrow"><span className="eyebrow-rule" /> IT’S MORE COMMON THAN YOU THINK</p>
          <h2 id="problem-title">Knowing English is one thing. <em>Speaking it is another.</em></h2>
        </motion.div>
        <div className="problem-aside">
          <p>Fluency grows when you have room to try, pause, and find your words without fear of getting it wrong.</p>
          <ul className="challenge-list">
            {challenges.map((challenge, index) => <li key={challenge}><span>0{index + 1}</span>{challenge}</li>)}
          </ul>
        </div>
      </div>
      <div className="problem-bottom"><span>Practice should feel like a conversation, not a test.</span><span className="problem-line" /></div>
    </section>
  )
}

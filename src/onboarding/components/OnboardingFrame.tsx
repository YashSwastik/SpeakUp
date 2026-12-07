import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { ONBOARDING_STEPS } from '../types/onboarding'
import '../../onboarding/Onboarding.css'

type OnboardingFrameProps = {
  currentStep: number
  onBack: () => void
  onContinue: () => void
  children: ReactNode
  error?: string | null
}

export function OnboardingFrame({ currentStep, onBack, onContinue, children, error }: OnboardingFrameProps) {
  const reduceMotion = useReducedMotion()
  const progress = currentStep === 0 ? 0 : Math.round((currentStep / (ONBOARDING_STEPS.length - 1)) * 100)
  return (
    <main className="onboarding-page">
      <header className="onboarding-topbar">
        <Link className="onboarding-wordmark" to="/" aria-label="SpeakUp home">speakup<span>.</span></Link>
        <span className="onboarding-topnote">A MORE PERSONAL WAY TO PRACTISE</span>
        <Link className="onboarding-exit" to="/">Exit setup <span aria-hidden="true">×</span></Link>
      </header>
      <div className="onboarding-progress-wrap">
        <ol className="onboarding-step-list" aria-label="Onboarding progress">
          {ONBOARDING_STEPS.map((label, index) => (
            <li key={label} className={index === currentStep ? 'is-current' : index < currentStep ? 'is-complete' : ''} aria-current={index === currentStep ? 'step' : undefined}>
              <span className="step-indicator">{index < currentStep ? '✓' : `0${index + 1}`}</span><span className="step-label">{label}</span>
            </li>
          ))}
        </ol>
        <div className="progress-track" role="progressbar" aria-label="Onboarding progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
      </div>
      <section className="onboarding-content" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={currentStep} className="onboarding-step-content" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .2 }}>
            {children}
          </motion.div>
        </AnimatePresence>
        {error && <p className="onboarding-error" role="alert">{error}</p>}
        <div className="onboarding-actions">
          <button className="onboarding-back" type="button" onClick={onBack} disabled={currentStep === 0}><ArrowLeft size={16} aria-hidden="true" /> Back</button>
          <button className="onboarding-continue" type="button" onClick={onContinue}>Continue <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </section>
      <footer className="onboarding-footer"><span>YOUR ANSWERS STAY ON THIS DEVICE</span><span>{currentStep === 0 ? 'A 5–7 MINUTE SETUP' : `${currentStep + 1} OF ${ONBOARDING_STEPS.length}`}</span></footer>
    </main>
  )
}

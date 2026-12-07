import { ArrowUpRight } from 'lucide-react'

export function WelcomeStep() {
  return (
    <div className="welcome-step">
      <p className="onboarding-eyebrow"><span /> YOUR SPEAKING JOURNEY, YOUR WAY</p>
      <h1>Let's find<br /><em>your voice.</em></h1>
      <p className="welcome-description">We’ll shape speaking practice around your goals, your experiences, and the level that feels right for you today.</p>
      <div className="welcome-details"><span><ArrowUpRight size={15} aria-hidden="true" /> A more personal practice plan</span><span><span className="welcome-time-mark">ABOUT 5–7 MINUTES</span> including a future spoken assessment</span></div>
      <p className="welcome-note">Your level here is your own assessment. A short spoken assessment will help us find a more accurate starting point in a later step.</p>
    </div>
  )
}

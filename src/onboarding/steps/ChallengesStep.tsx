import { challengeOptions } from '../data/options'
import type { OnboardingAnswers } from '../types/onboarding'

type ChallengesStepProps = {
  selected: string[]
  otherChallenge: string
  onToggle: (challenge: string) => void
  onChange: <K extends keyof OnboardingAnswers>(key: K, value: OnboardingAnswers[K]) => void
}

export function ChallengesStep({ selected, otherChallenge, onToggle, onChange }: ChallengesStepProps) {
  return (
    <div className="form-step challenges-step">
      <p className="onboarding-eyebrow"><span /> EVERY SPEAKER HAS THEIR OWN CHALLENGES</p>
      <h1>What gets in<br /><em>your way?</em></h1>
      <p className="form-step-intro">Choose anything that sounds familiar. There’s no right or wrong answer.</p>
      <fieldset className="choice-fieldset">
        <legend className="visually-hidden">Choose any speaking challenges that apply to you</legend>
        <div className="choice-grid challenges-grid">
          {challengeOptions.map((challenge) => <label className={`choice-option${selected.includes(challenge) ? ' is-selected' : ''}`} key={challenge}><input type="checkbox" checked={selected.includes(challenge)} onChange={() => onToggle(challenge)} /><span className="choice-check" aria-hidden="true">✓</span><span>{challenge}</span></label>)}
        </div>
      </fieldset>
      <label className="onboarding-field other-challenge-field">Anything else you’d like us to know? <span className="optional-label">OPTIONAL</span><textarea rows={3} maxLength={500} value={otherChallenge} onChange={(event) => onChange('otherChallenge', event.target.value)} placeholder="Share only what you’re comfortable sharing." /></label>
      <p className="selection-count" aria-live="polite">{selected.length === 0 ? 'You can skip this step' : `${selected.length} selected`}</p>
    </div>
  )
}

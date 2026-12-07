import { goalOptions } from '../data/options'
import type { OnboardingAnswers } from '../types/onboarding'

type GoalsStepProps = {
  selected: string[]
  onToggle: (goal: string) => void
  firstName: OnboardingAnswers['firstName']
}

export function GoalsStep({ selected, onToggle, firstName }: GoalsStepProps) {
  return (
    <div className="form-step goals-step">
      <p className="onboarding-eyebrow"><span /> WHAT WOULD YOU LIKE TO WORK ON?</p>
      <h1>{firstName.trim() ? `What matters to you, ${firstName.trim()}?` : 'What would you like to work on?'}</h1>
      <p className="form-step-intro">Choose all the goals that feel meaningful. You can always change them later.</p>
      <fieldset className="choice-fieldset">
        <legend className="visually-hidden">Choose one or more speaking goals</legend>
        <div className="choice-grid goals-grid">
          {goalOptions.map((goal) => <label className={`choice-option${selected.includes(goal) ? ' is-selected' : ''}`} key={goal}><input type="checkbox" checked={selected.includes(goal)} onChange={() => onToggle(goal)} /><span className="choice-check" aria-hidden="true">✓</span><span>{goal}</span></label>)}
        </div>
      </fieldset>
      <p className="selection-count" aria-live="polite">{selected.length === 0 ? 'Select at least one' : `${selected.length} selected`}</p>
    </div>
  )
}

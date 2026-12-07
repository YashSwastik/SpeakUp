import { levelOptions } from '../data/options'
import type { OnboardingAnswers, SelfSelectedLevel } from '../types/onboarding'

type LevelStepProps = {
  selected: OnboardingAnswers['selfSelectedLevel']
  onChange: (level: SelfSelectedLevel) => void
}

export function LevelStep({ selected, onChange }: LevelStepProps) {
  return (
    <div className="form-step level-step">
      <p className="onboarding-eyebrow"><span /> YOUR OWN STARTING POINT</p>
      <h1>How does speaking English<br /><em>feel today?</em></h1>
      <p className="form-step-intro">Choose the description that feels closest. This is your self-selected level, not an official proficiency result.</p>
      <fieldset className="choice-fieldset level-fieldset">
        <legend className="visually-hidden">Choose the English speaking level that feels closest to you</legend>
        <div className="level-list">
          {levelOptions.map(({ level, name, description }) => <label className={`level-option${selected === level ? ' is-selected' : ''}`} key={level}><input type="radio" name="selfSelectedLevel" value={level} checked={selected === level} onChange={() => onChange(level as SelfSelectedLevel)} /><span className="level-radio" aria-hidden="true" /><span className="level-code">{level}</span><span className="level-description"><strong>{name}</strong><span>{description}</span></span></label>)}
        </div>
      </fieldset>
      <p className="level-disclaimer">Your estimate and any future AI assessment will be kept distinct. A spoken assessment is not available yet.</p>
    </div>
  )
}

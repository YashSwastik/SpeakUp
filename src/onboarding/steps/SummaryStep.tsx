import { ArrowRight, Pencil } from 'lucide-react'
import { levelOptions } from '../data/options'
import type { OnboardingAnswers } from '../types/onboarding'

type SummaryStepProps = {
  answers: OnboardingAnswers
  onEdit: (step: number) => void
}

export function SummaryStep({ answers, onEdit }: SummaryStepProps) {
  const level = levelOptions.find((option) => option.level === answers.selfSelectedLevel)
  return (
    <div className="form-step summary-step">
      <p className="onboarding-eyebrow"><span /> A STARTING POINT THAT’S YOURS</p>
      <h1>Your speaking journey<br /><em>starts here{answers.firstName.trim() ? `, ${answers.firstName.trim()}` : ''}.</em></h1>
      <p className="form-step-intro">Here’s what you’ve shared. You can revisit any answer before the next stage.</p>
      <div className="summary-list">
        <section className="summary-group"><div className="summary-group-heading"><h2>Your profile</h2><button type="button" onClick={() => onEdit(1)}><Pencil size={12} aria-hidden="true" /> Edit</button></div><p>{answers.firstName} · {answers.nativeLanguage}{answers.otherLanguages.trim() ? ` · Also speaks ${answers.otherLanguages.trim()}` : ''}</p></section>
        <section className="summary-group"><div className="summary-group-heading"><h2>Your goals <span>{answers.goals.length}</span></h2><button type="button" onClick={() => onEdit(2)}><Pencil size={12} aria-hidden="true" /> Edit</button></div><ul>{answers.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul></section>
        <section className="summary-group"><div className="summary-group-heading"><h2>Your challenges <span>{answers.challenges.length}</span></h2><button type="button" onClick={() => onEdit(3)}><Pencil size={12} aria-hidden="true" /> Edit</button></div>{answers.challenges.length || answers.otherChallenge.trim() ? <ul>{answers.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}{answers.otherChallenge.trim() && <li>{answers.otherChallenge.trim()}</li>}</ul> : <p>No challenges selected.</p>}</section>
        <section className="summary-group"><div className="summary-group-heading"><h2>Your self-selected level</h2><button type="button" onClick={() => onEdit(4)}><Pencil size={12} aria-hidden="true" /> Edit</button></div><p>{level ? <><strong>{level.level} — {level.name}</strong><span className="summary-level-description">{level.description}</span></> : 'No level selected.'}</p></section>
      </div>
      <div className="summary-next-note"><span className="summary-next-number">NEXT</span><p>A short spoken AI assessment will help establish a more accurate starting point in the next stage. It is not available yet, and no assessment results have been generated.</p><ArrowRight size={16} aria-hidden="true" /></div>
    </div>
  )
}

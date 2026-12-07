import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingFrame } from '../onboarding/components/OnboardingFrame'
import { WelcomeStep } from '../onboarding/steps/WelcomeStep'
import { useOnboardingDraft } from '../onboarding/useOnboardingDraft'
import { validateStep } from '../onboarding/validation'
import { ProfileStep } from '../onboarding/steps/ProfileStep'
import { GoalsStep } from '../onboarding/steps/GoalsStep'
import { ChallengesStep } from '../onboarding/steps/ChallengesStep'
import { LevelStep } from '../onboarding/steps/LevelStep'
import { SummaryStep } from '../onboarding/steps/SummaryStep'

function CurrentStep({ draft }: { draft: ReturnType<typeof useOnboardingDraft> }) {
  if (draft.currentStep === 0) return <WelcomeStep />
  if (draft.currentStep === 1) return <ProfileStep answers={draft.answers} onChange={draft.updateAnswer} />
  if (draft.currentStep === 2) return <GoalsStep selected={draft.answers.goals} firstName={draft.answers.firstName} onToggle={(goal) => draft.toggleChoice('goals', goal)} />
  if (draft.currentStep === 3) return <ChallengesStep selected={draft.answers.challenges} otherChallenge={draft.answers.otherChallenge} onToggle={(challenge) => draft.toggleChoice('challenges', challenge)} onChange={draft.updateAnswer} />
  if (draft.currentStep === 4) return <LevelStep selected={draft.answers.selfSelectedLevel} onChange={(level) => draft.updateAnswer('selfSelectedLevel', level)} />
  if (draft.currentStep === 5) return <SummaryStep answers={draft.answers} onEdit={draft.goToStep} />
  return <div className="onboarding-placeholder"><p className="onboarding-eyebrow"><span /> STEP {draft.currentStep + 1}</p><h1>Getting to know you.</h1><p>Your answers will be saved as you go.</p></div>
}

export function OnboardingPage() {
  const draft = useOnboardingDraft()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  function continueStep() {
    const validationError = validateStep(draft.currentStep, draft.answers)
    if (validationError) {
      setError(validationError)
      return
    }
    setError(null)
    if (draft.currentStep === 5) {
      navigate('/onboarding/assessment')
      return
    }
    draft.goToStep(draft.currentStep + 1)
  }

  function goBack() {
    setError(null)
    draft.goToStep(draft.currentStep - 1)
  }

  return (
    <OnboardingFrame currentStep={draft.currentStep} onBack={goBack} onContinue={continueStep} error={error}>
      <CurrentStep draft={draft} />
    </OnboardingFrame>
  )
}

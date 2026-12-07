import type { OnboardingAnswers } from './types/onboarding'

export function validateStep(step: number, answers: OnboardingAnswers): string | null {
  if (step === 1) {
    if (!answers.firstName.trim()) return 'Add your first name to continue.'
    if (!answers.nativeLanguage.trim()) return 'Choose or enter your native language to continue.'
  }
  if (step === 2 && answers.goals.length === 0) return 'Choose at least one goal to continue.'
  if (step === 4 && !answers.selfSelectedLevel) return 'Choose the level that feels closest to you.'
  return null
}

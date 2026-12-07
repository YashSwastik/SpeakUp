export type SelfSelectedLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export type OnboardingAnswers = {
  firstName: string
  nativeLanguage: string
  otherLanguages: string
  goals: string[]
  challenges: string[]
  otherChallenge: string
  selfSelectedLevel: SelfSelectedLevel | ''
}

export type OnboardingState = {
  answers: OnboardingAnswers
  currentStep: number
}

export const emptyAnswers: OnboardingAnswers = {
  firstName: '',
  nativeLanguage: '',
  otherLanguages: '',
  goals: [],
  challenges: [],
  otherChallenge: '',
  selfSelectedLevel: '',
}

export const ONBOARDING_STORAGE_KEY = 'speakup.onboarding.v1'
export const ONBOARDING_STEPS = ['Welcome', 'Your profile', 'Your goals', 'Your challenges', 'Your level', 'Your summary'] as const

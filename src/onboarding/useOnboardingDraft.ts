import { useCallback, useEffect, useState } from 'react'
import { emptyAnswers, ONBOARDING_STORAGE_KEY, type OnboardingAnswers, type OnboardingState } from './types/onboarding'

function readDraft(): OnboardingState {
  if (typeof window === 'undefined') return { answers: emptyAnswers, currentStep: 0 }
  try {
    const stored = window.localStorage.getItem(ONBOARDING_STORAGE_KEY)
    if (!stored) return { answers: emptyAnswers, currentStep: 0 }
    const parsed: unknown = JSON.parse(stored)
    if (!parsed || typeof parsed !== 'object') return { answers: emptyAnswers, currentStep: 0 }
    const draft = parsed as Partial<OnboardingState>
    const storedAnswers = draft.answers && typeof draft.answers === 'object' ? draft.answers as Partial<OnboardingAnswers> : {}
    const strings = (value: unknown) => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
    const answers: OnboardingAnswers = {
      firstName: typeof storedAnswers.firstName === 'string' ? storedAnswers.firstName : emptyAnswers.firstName,
      nativeLanguage: typeof storedAnswers.nativeLanguage === 'string' ? storedAnswers.nativeLanguage : emptyAnswers.nativeLanguage,
      otherLanguages: typeof storedAnswers.otherLanguages === 'string' ? storedAnswers.otherLanguages : emptyAnswers.otherLanguages,
      goals: strings(storedAnswers.goals),
      challenges: strings(storedAnswers.challenges),
      otherChallenge: typeof storedAnswers.otherChallenge === 'string' ? storedAnswers.otherChallenge : emptyAnswers.otherChallenge,
      selfSelectedLevel: levels.includes(storedAnswers.selfSelectedLevel as typeof levels[number]) ? storedAnswers.selfSelectedLevel as typeof levels[number] : '',
    }
    const currentStep = Number.isInteger(draft.currentStep) && draft.currentStep! >= 0 && draft.currentStep! <= 5 ? draft.currentStep! : 0
    return { answers, currentStep }
  } catch {
    return { answers: emptyAnswers, currentStep: 0 }
  }
}

export function useOnboardingDraft() {
  const [draft, setDraft] = useState<OnboardingState>(readDraft)

  useEffect(() => {
    try {
      window.localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // The flow remains usable when browser storage is disabled or full.
    }
  }, [draft])

  const updateAnswer = useCallback(<K extends keyof OnboardingAnswers>(key: K, value: OnboardingAnswers[K]) => {
    setDraft((current) => ({ ...current, answers: { ...current.answers, [key]: value } }))
  }, [])

  const toggleChoice = useCallback((key: 'goals' | 'challenges', choice: string) => {
    setDraft((current) => {
      const selected = current.answers[key]
      const values = selected.includes(choice) ? selected.filter((item) => item !== choice) : [...selected, choice]
      return { ...current, answers: { ...current.answers, [key]: values } }
    })
  }, [])

  const goToStep = useCallback((currentStep: number) => {
    setDraft((current) => ({ ...current, currentStep: Math.max(0, Math.min(5, currentStep)) }))
  }, [])

  return { ...draft, updateAnswer, toggleChoice, goToStep }
}

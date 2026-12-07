import type { OnboardingAnswers } from '../types/onboarding'

type ProfileStepProps = {
  answers: OnboardingAnswers
  onChange: <K extends keyof OnboardingAnswers>(key: K, value: OnboardingAnswers[K]) => void
}

const languageSuggestions = ['Arabic', 'Bengali', 'Chinese', 'English', 'French', 'German', 'Hindi', 'Japanese', 'Portuguese', 'Spanish', 'Tamil', 'Telugu', 'Urdu']

export function ProfileStep({ answers, onChange }: ProfileStepProps) {
  return (
    <div className="form-step profile-step">
      <p className="onboarding-eyebrow"><span /> A LITTLE ABOUT YOU</p>
      <h1>Let’s start<br /><em>with your story.</em></h1>
      <p className="form-step-intro">A few details help us make your practice feel more personal.</p>
      <div className="profile-fields">
        <label className="onboarding-field">First name <span aria-hidden="true">*</span><input required aria-required="true" autoComplete="given-name" name="firstName" value={answers.firstName} onChange={(event) => onChange('firstName', event.target.value)} placeholder="What should we call you?" /></label>
        <label className="onboarding-field">Native language <span aria-hidden="true">*</span><input required aria-required="true" list="native-language-options" name="nativeLanguage" value={answers.nativeLanguage} onChange={(event) => onChange('nativeLanguage', event.target.value)} placeholder="Choose or type a language" /><datalist id="native-language-options">{languageSuggestions.map((language) => <option key={language} value={language} />)}</datalist></label>
        <label className="onboarding-field">Other languages spoken <span className="optional-label">OPTIONAL</span><input name="otherLanguages" value={answers.otherLanguages} onChange={(event) => onChange('otherLanguages', event.target.value)} placeholder="For example, Hindi, French" /><span className="field-hint">Separate languages with commas.</span></label>
      </div>
    </div>
  )
}

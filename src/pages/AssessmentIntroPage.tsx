import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import '../onboarding/Onboarding.css'

export function AssessmentIntroPage() {
  return (
    <main className="onboarding-page assessment-intro-page">
      <header className="onboarding-topbar"><Link className="onboarding-wordmark" to="/">speakup<span>.</span></Link><span className="onboarding-topnote">YOUR NEXT STEP</span><Link className="onboarding-exit" to="/">Exit setup <span aria-hidden="true">×</span></Link></header>
      <section className="assessment-intro-content"><p className="onboarding-eyebrow"><span /> NEXT STAGE · SPOKEN ASSESSMENT</p><h1>Your starting point,<br /><em>in your own words.</em></h1><p>A short spoken assessment will help establish a more accurate picture of your current speaking level. It will consider your responses and help shape future practice.</p><div className="assessment-not-ready"><span className="assessment-status-mark" /> Spoken assessment is not available yet. No audio has been recorded and no assessment result has been generated.</div><Link className="assessment-back-link" to="/onboarding"><ArrowLeft size={15} aria-hidden="true" /> Return to your onboarding summary</Link></section>
    </main>
  )
}

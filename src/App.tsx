import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { Problem } from './sections/Problem'
import { ProductDemo } from './sections/ProductDemo'
import { Features } from './sections/Features'
import { PracticeModes } from './sections/PracticeModes'
import { HowItWorks } from './sections/HowItWorks'
import { FinalCTA } from './sections/FinalCTA'
import { Footer } from './sections/Footer'
import { Navigate, Route, Routes } from 'react-router-dom'
import { OnboardingPage } from './pages/OnboardingPage'
import { AssessmentIntroPage } from './pages/AssessmentIntroPage'
import './App.css'

function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <ProductDemo />
        <Features />
        <PracticeModes />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />
      <Route path="/onboarding/assessment" element={<AssessmentIntroPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

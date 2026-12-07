import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { Problem } from './sections/Problem'
import { ProductDemo } from './sections/ProductDemo'
import { Features } from './sections/Features'
import { PracticeModes } from './sections/PracticeModes'
import { HowItWorks } from './sections/HowItWorks'
import { FinalCTA } from './sections/FinalCTA'
import { Footer } from './sections/Footer'
import './App.css'

function App() {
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

export default App

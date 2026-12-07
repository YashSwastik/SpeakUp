import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Practice modes', href: '#practice' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="SpeakUp home">speakup<span>.</span></a>
        <div className="nav-links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="sign-in" href="#account-info">Sign in</a>
          <Link className="button button-dark nav-cta" to="/onboarding">Get started <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <button className="menu-toggle" type="button" aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen((open) => !open)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <div id="mobile-navigation" className={`mobile-navigation${isOpen ? ' is-open' : ''}`}>
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>{link.label}</a>)}
        <a href="#account-info" onClick={() => setIsOpen(false)}>Sign in</a>
        <Link className="mobile-start" to="/onboarding" onClick={() => setIsOpen(false)}>Get started <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
    </header>
  )
}

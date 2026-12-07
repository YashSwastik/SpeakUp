import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function Footer() {
  const [openPolicy, setOpenPolicy] = useState<'privacy' | 'terms' | null>(null)
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-brand"><a className="wordmark" href="#top" aria-label="SpeakUp, back to top">speakup<span>.</span></a><p>Find your voice.<br />Express yourself.</p></div>
        <div className="footer-column"><h2>Explore</h2><a href="#practice">Product <ArrowUpRight size={12} /></a><a href="#features">Features <ArrowUpRight size={12} /></a><a href="#about">About <ArrowUpRight size={12} /></a></div>
        <div className="footer-column"><h2>Information</h2><button type="button" aria-expanded={openPolicy === 'privacy'} onClick={() => setOpenPolicy(openPolicy === 'privacy' ? null : 'privacy')}>Privacy <span aria-hidden="true">{openPolicy === 'privacy' ? '−' : '+'}</span></button><button type="button" aria-expanded={openPolicy === 'terms'} onClick={() => setOpenPolicy(openPolicy === 'terms' ? null : 'terms')}>Terms <span aria-hidden="true">{openPolicy === 'terms' ? '−' : '+'}</span></button><span className="footer-account-note" id="account-info">Sign in isn’t available in this preview.</span></div>
        <p className="footer-signoff">A little more<br /><em>you, out loud.</em></p>
      </div>
      {openPolicy && <div className="policy-panel" role="region" aria-live="polite" aria-label={openPolicy === 'privacy' ? 'Privacy information' : 'Terms information'}><strong>{openPolicy === 'privacy' ? 'Privacy' : 'Terms'}</strong><p>{openPolicy === 'privacy' ? 'This landing page preview does not collect or transmit speech or personal information. Account and speech processing features are not active.' : 'SpeakUp is presented as a product preview. Conversation examples are illustrative; coaching, AI responses, and speech analysis are not active on this page.'}</p></div>}
      <div className="footer-bottom"><span>© {year} SpeakUp</span><span>Made for the moments that matter.</span><a href="#top">Back to top ↑</a></div>
    </footer>
  )
}

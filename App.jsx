import flyerImg from './flyer.jpg'
import logoBlack from './logo-black.jpg'
import logoWhite from './logo-white.jpg'
import { useState } from 'react'

const PHONE_DISPLAY = '99001 73295'
const PHONE_TEL = 'tel:+919900173295'
const WHATSAPP = 'https://wa.me/919900173295?text=Hi%20Urban%20Nest%20%26%20Solutions%2C%20I%20need%20a%20service.'

const services = [
  { name: 'Interior Design', icon: 'sofa', desc: 'Beautiful, functional interiors for homes and offices.' },
  { name: 'Plumbing', icon: 'wrench', desc: 'Leak repairs, fittings and complete plumbing work.' },
  { name: 'Electrical', icon: 'bolt', desc: 'Wiring, repairs and safe electrical installations.' },
  { name: 'CCTV Installation', icon: 'camera', desc: 'Camera setup and security for home and business.' },
  { name: 'Home Cleaning Services', icon: 'broom', desc: 'Deep cleaning that makes your space shine.' },
  { name: 'Painting', icon: 'roller', desc: 'Fresh coats, textures and clean finishes.' },
  { name: 'A/C Service', icon: 'ac', desc: 'Installation, servicing and repair of air conditioners.' },
  { name: 'Carpentry', icon: 'hammer', desc: 'Furniture, fittings and custom woodwork.' },
  { name: 'False Ceiling Works', icon: 'ceiling', desc: 'Modern false ceilings with clean lighting design.' },
  { name: 'Masonry', icon: 'brick', desc: 'Strong construction and repair work that lasts.' },
  { name: 'Tiles Fittings', icon: 'tiles', desc: 'Perfect tile laying for floors and walls.' },
  { name: 'Water Filter Services', icon: 'filter', desc: 'Installation and service of water purifiers.' },
]

function Icon({ name }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'sofa':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3z"/><path d="M5 18v2M19 18v2"/><path d="M9 9c1 0 1 1 0 2M14 12c1.2-1 1.2-2.5 0-3.5"/></svg>)
    case 'wrench':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M14.5 6.5a4 4 0 0 0-5.6 4.9L4 16.3a2.1 2.1 0 0 0 3 3l4.9-4.9a4 4 0 0 0 4.9-5.6l-2.6 2.6-2.1-2.1 2.4-2.8z"/><path d="M9 15l1.5 1.5"/></svg>)
    case 'bolt':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>)
    case 'camera':
      return (<svg viewBox="0 0 24 24" {...common}><rect x="2" y="7" width="13" height="9" rx="2"/><path d="M15 10l6-3v9l-6-3"/><circle cx="6" cy="18" r="1.6"/><path d="M6 16.4V14"/></svg>)
    case 'broom':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M14 3L9.5 12.5"/><path d="M7 13c2.5-1 5.5-0.5 7 1.5l1.8 2.8c-2.5 2.7-7 2.4-9.3-0.4L7 13z"/><path d="M18.5 8.5l1-1M20 12h1.4M17.5 5.5l.6-1.2"/></svg>)
    case 'roller':
      return (<svg viewBox="0 0 24 24" {...common}><rect x="3" y="4" width="13" height="5" rx="1.5"/><path d="M16 6.5h3.5a1 1 0 0 1 1 1V11a1 1 0 0 1-1 1h-8v3"/><rect x="10.5" y="15" width="3" height="6" rx="1"/></svg>)
    case 'ac':
      return (<svg viewBox="0 0 24 24" {...common}><rect x="3" y="4" width="18" height="8" rx="2"/><path d="M7 8.5h10"/><path d="M6 15c0 2 1 2.5 1 4M12 15c0 2 1 2.5 1 4M18 15c0 2 1 2.5 1 4"/></svg>)
    case 'hammer':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M13.5 4.5l6 6-2 2-6-6z"/><path d="M11.5 6.5L4 14l2.5 2.5L14 9"/><path d="M15 3.5c1.5-1 3.5-1 5 0.5"/></svg>)
    case 'ceiling':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M3 5h18"/><path d="M6 5v4M12 5v4M18 5v4"/><path d="M4 9h16"/><circle cx="8" cy="14" r="1.4"/><circle cx="16" cy="14" r="1.4"/><path d="M8 15.5V18M16 15.5V18M5 20h14"/></svg>)
    case 'brick':
      return (<svg viewBox="0 0 24 24" {...common}><rect x="3" y="6" width="18" height="12" rx="1"/><path d="M3 10h18M3 14h18M9 6v4M15 6v4M6 10v4M12 10v4M18 10v4M9 14v4M15 14v4"/></svg>)
    case 'tiles':
      return (<svg viewBox="0 0 24 24" {...common}><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/></svg>)
    case 'filter':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M6 3h12v3H6z"/><path d="M7 6v11a5 5 0 0 0 10 0V6"/><path d="M12 14c-1.2 1.4-1.8 2.4-1.8 3.3A1.8 1.8 0 0 0 12 19a1.8 1.8 0 0 0 1.8-1.7c0-.9-.6-1.9-1.8-3.3z"/></svg>)
    default:
      return null
  }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="site">
      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <img src={logoBlack} alt="Urban Nest & Solutions logo" className="brand-logo" />
          </a>
          <button className="menu-btn" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav className={menuOpen ? 'nav open' : 'nav'} onClick={() => setMenuOpen(false)}>
            <a href="#services">Services</a>
            <a href="#why">Why Us</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href={PHONE_TEL} className="btn btn-nav">Call {PHONE_DISPLAY}</a>
          </nav>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="container hero-inner">
          <img src={logoBlack} alt="Urban Nest & Solutions" className="hero-logo" />
          <p className="hero-kicker">Interior Decoration · Plumbing · Electrical · CCTV Camera Installation Service</p>
          <h1>Your Trusted Partner for <span className="hl-teal">Home</span> &amp; <span className="hl-orange">Commercial</span> Services</h1>
          <p className="hero-sub">Quality, Reliability &amp; Excellence in every job we do.</p>
          <div className="hero-cta">
            <a href={PHONE_TEL} className="btn btn-primary">Call {PHONE_DISPLAY}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-outline">WhatsApp Us</a>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-sub">One team for every home and commercial need.</p>
          <div className="grid">
            {services.map((s) => (
              <div className="card" key={s.name}>
                <div className="card-icon"><Icon name={s.icon} /></div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" id="why">
        <div className="container">
          <h2 className="section-title light">Why Urban Nest?</h2>
          <div className="why-grid">
            <div className="why-item"><div className="why-num">01</div><h3>Reliable</h3><p>We show up on time and finish what we start.</p></div>
            <div className="why-item"><div className="why-num">02</div><h3>Professional</h3><p>Skilled people, honest pricing, tidy work.</p></div>
            <div className="why-item"><div className="why-num">03</div><h3>24/7 Support</h3><p>Help is one call away, any time you need it.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about-inner">
          <div className="about-text">
            <h2 className="section-title">About Us</h2>
            <p>Urban Nest &amp; Solutions takes care of the work that keeps your home or business running - from interior decoration, plumbing and electrical work to CCTV camera installation, cleaning, painting, carpentry and more.</p>
            <p>Led by <strong>Syed Ayaz</strong>, we believe every space deserves care and every customer deserves honest, quality work. That is how we keep <em>Empowering Dreams!</em></p>
            <a href={PHONE_TEL} className="btn btn-primary">Talk to Us Today</a>
          </div>
          <div className="about-media">
            <img src={flyerImg} alt="Urban Nest & Solutions services flyer" className="flyer-img" />
          </div>
        </div>
      </section>

      <section className="section section-cta" id="contact">
        <div className="container contact-inner">
          <img src={logoWhite} alt="Urban Nest & Solutions logo" className="contact-logo" />
          <h2>Need a service? Call us now.</h2>
          <p className="contact-name">Syed Ayaz</p>
          <a href={PHONE_TEL} className="contact-phone">{PHONE_DISPLAY}</a>
          <div className="hero-cta">
            <a href={PHONE_TEL} className="btn btn-primary">Call Now</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-outline-dark">WhatsApp Us</a>
          </div>
          <div className="hero-cta" aria-label="Follow Urban Nest on social media">
            <a href="https://www.facebook.com/syedayaz.ayaz.18" target="_blank" rel="noreferrer" className="btn btn-outline-dark">Facebook</a>
            <a href="https://www.instagram.com/syedayaz.electrician" target="_blank" rel="noreferrer" className="btn btn-outline-dark">Instagram</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <img src={logoBlack} alt="Urban Nest & Solutions" className="footer-logo" />
          <p className="footer-tag">Empowering Dreams!</p>
          <p className="footer-line">Reliable · Professional · 24/7 Support</p>
          <p className="footer-copy">© {new Date().getFullYear()} Urban Nest &amp; Solutions. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

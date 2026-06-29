import { useState, useEffect } from 'react'
import PropertyScene from './PropertyScene.jsx'
import { Icon } from './Icons.jsx'
import './App.css'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Partners', href: '#partners' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const TRUST_CARDS = [
  {
    icon: 'vetted',
    title: 'Vetted Service Partners',
    body: 'Reviewed for commercial capability, insurance documentation, and operational fit.',
  },
  {
    icon: 'coordination',
    title: 'Centralized Coordination',
    body: 'One point of contact for scheduling, communication, and vendor management.',
  },
  {
    icon: 'proof',
    title: 'Proof of Work',
    body: 'Photo documentation and closeout details for completed services.',
  },
  {
    icon: 'commercial',
    title: 'Commercial Focus',
    body: 'Built for property managers, facility teams, and commercial operators.',
  },
]

const SERVICES = [
  {
    icon: 'leaf',
    title: 'Grounds & Snow',
    body: 'Landscaping, lawn maintenance, seasonal cleanup, snow removal, and ice management.',
  },
  {
    icon: 'parking',
    title: 'Parking Lot Services',
    body: 'Sweeping, striping, crack sealing, sealcoating coordination, and lot maintenance.',
  },
  {
    icon: 'droplet',
    title: 'Exterior Cleaning',
    body: 'Pressure washing, building washing, sidewalk cleaning, and surface care.',
  },
  {
    icon: 'sparkles',
    title: 'Janitorial & Floor Care',
    body: 'Office cleaning, restroom service, hard floor care, carpet care, and recurring support.',
  },
  {
    icon: 'wrench',
    title: 'General Facility Support',
    body: 'Hauling, minor repairs, vendor coordination, property punch-list support, and specialty requests.',
  },
]

const STEPS = [
  { icon: 'request', num: '01', title: 'Request', body: 'Tell us about the property, location, timeline, and service need.' },
  { icon: 'scope', num: '02', title: 'Scope', body: 'Reliant reviews the request and coordinates the right service partner path.' },
  { icon: 'execute', num: '03', title: 'Execute', body: 'Approved service partners complete the work with communication and oversight.' },
  { icon: 'closeout', num: '04', title: 'Closeout', body: 'Receive updates, proof-of-work documentation, and service closeout details.' },
]

const WHY_BULLETS = [
  'West Michigan focused',
  'Commercial property service coordination',
  'Vetted service partner network',
  'Proof-of-work documentation',
  'Clear communication from request to closeout',
  'Veteran-owned leadership',
]

const PROPERTY_TYPES = [
  { variant: 'office', title: 'Office Parks', body: 'Multi-tenant offices and professional campuses.' },
  { variant: 'retail', title: 'Retail Centers', body: 'Strip centers, plazas, and storefront properties.' },
  { variant: 'industrial', title: 'Industrial & Facilities', body: 'Warehouses, flex space, and facility exteriors.' },
]

const HERO_PANEL = [
  { label: 'Service Coordination', status: 'Active' },
  { label: 'Partner Review', status: 'In Review' },
  { label: 'Proof of Work', status: 'Documented' },
  { label: 'Closeout Tracking', status: 'On Track' },
  { label: 'Vendor Status', status: 'Confirmed' },
  { label: 'Property Request', status: 'Received' },
]

function Logo() {
  return (
    <a href="#top" className="brand" aria-label="Reliant Operations Group home">
      <span className="brand-mark" aria-hidden="true">
        R
      </span>
      <span className="brand-text">
        <strong>RELIANT</strong>
        <span>Operations Group</span>
      </span>
    </a>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo />

        <nav className="nav-desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-gold header-cta">
          Request a Quote
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <nav className="nav-mobile" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-gold" onClick={() => setMenuOpen(false)}>
            Request a Quote
          </a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> Commercial Property Services
          </span>
          <h1>
            Commercial Property Services, Managed From{' '}
            <span className="gold">Start to Finish.</span>
          </h1>
          <p className="lede">
            Reliant coordinates vetted service partners for commercial properties across
            West Michigan. One accountable partner. Consistent results. Clear documentation.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-gold">
              Request a Quote
            </a>
            <a href="#partners" className="btn btn-ghost">
              Become a Service Partner
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <PropertyScene variant="office" className="hero-scene" />
          <aside className="hero-panel" aria-label="Service coordination overview">
            <div className="panel-head">
              <span className="panel-title">Coordination Overview</span>
              <span className="panel-dot" aria-hidden="true" />
            </div>
            <ul className="panel-list">
              {HERO_PANEL.map((item) => (
                <li key={item.label}>
                  <span className="panel-label">{item.label}</span>
                  <span className="panel-status">{item.status}</span>
                </li>
              ))}
            </ul>
            <div className="panel-foot">
              <span>Request → Scope → Execute → Closeout</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

function ValueBar() {
  return (
    <section className="valuebar">
      <div className="container">
        <div className="valuebar-grid">
          {TRUST_CARDS.map((card) => (
            <article key={card.title} className="valuebar-item">
              <span className="vb-icon">
                <Icon name={card.icon} />
              </span>
              <div>
                <h3>{card.title}</h3>
                <p className="muted">{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead
          eyebrow="Our Services"
          title="Comprehensive Property Service Support"
          subtitle="Reliant coordinates the service lanes commercial properties need most."
        />
        <div className="services-grid">
          {SERVICES.map((s) => (
            <article key={s.title} className="card service-card">
              <span className="icon-chip">
                <Icon name={s.icon} />
              </span>
              <h3>{s.title}</h3>
              <p className="muted">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Properties() {
  return (
    <section className="section section-deep" id="properties">
      <div className="container">
        <SectionHead
          eyebrow="Commercial Properties"
          title="Built for the properties that keep West Michigan working"
          subtitle="From professional offices to retail and industrial facilities, Reliant coordinates the exterior and facility services commercial properties rely on."
        />
        <div className="showcase-grid">
          {PROPERTY_TYPES.map((p) => (
            <article key={p.variant} className="card showcase-card">
              <PropertyScene variant={p.variant} className="showcase-scene" />
              <div className="showcase-body">
                <h3>{p.title}</h3>
                <p className="muted">{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <SectionHead eyebrow="How It Works" title="Simple. Coordinated. Accountable." />
        <div className="steps-line">
          {STEPS.map((step) => (
            <article key={step.num} className="step">
              <span className="step-icon">
                <Icon name={step.icon} />
              </span>
              <span className="step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p className="muted">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyReliant() {
  return (
    <section className="section section-deep" id="about">
      <div className="container why-grid">
        <div className="why-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> Why Reliant
          </span>
          <h2>One Partner. Multiple Trades.</h2>
          <p className="muted why-body">
            Property teams should not have to chase multiple vendors for every service need.
            Reliant brings coordination, service partner review, communication, and
            documentation into one managed process.
          </p>
          <a href="#contact" className="btn btn-gold">
            Request a Quote
          </a>
        </div>
        <ul className="why-bullets">
          {WHY_BULLETS.map((b) => (
            <li key={b}>
              <span className="check" aria-hidden="true">
                <Icon name="check" />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function PartnerCTA() {
  return (
    <section className="section" id="partners">
      <div className="container">
        <div className="banner">
          <span className="banner-accent" aria-hidden="true" />
          <span className="eyebrow">Service Partner Network</span>
          <h2>Join the Reliant Service Partner Network</h2>
          <p className="muted banner-body">
            Reliant is building a trusted network of qualified commercial service partners across
            West Michigan. If your company serves commercial properties and can meet
            documentation, communication, and quality expectations, we want to hear from you.
          </p>
          <a href="#contact" className="btn btn-gold">
            Become a Service Partner
          </a>
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section section-light" id="contact">
      <div className="container">
        <SectionHead
          eyebrow="Get In Touch"
          title="Ready to simplify commercial property services?"
          subtitle="Whether you manage one property or a growing portfolio, Reliant helps coordinate the services that keep commercial properties moving."
        />

        <div className="contact-actions">
          <a href="#contact-form" className="btn btn-gold">
            Request a Quote
          </a>
          <a href="#contact-form" className="btn btn-ghost">
            Become a Service Partner
          </a>
        </div>

        <form className="card contact-card" id="contact-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Name
              <input type="text" name="name" placeholder="Your name" autoComplete="name" />
            </label>
            <label>
              Company
              <input type="text" name="company" placeholder="Company name" autoComplete="organization" />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="you@company.com" autoComplete="email" />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" placeholder="(616) 555-0100" autoComplete="tel" />
            </label>
            <label>
              Property City
              <input type="text" name="city" placeholder="Grand Rapids" />
            </label>
            <label>
              Service Needed
              <input type="text" name="service" placeholder="e.g. Parking lot maintenance" />
            </label>
            <label className="full">
              Message
              <textarea name="message" rows="4" placeholder="Tell us about the property and timeline." />
            </label>
          </div>

          <div className="form-foot">
            <button type="submit" className="btn btn-gold">
              Submit Request
            </button>
            <span className="form-note">
              {submitted
                ? 'Thanks — form submission coming soon. In the meantime, email info@reliantoperationsgroup.com.'
                : 'Or email us directly at '}
              {!submitted && (
                <a className="gold" href="mailto:info@reliantoperationsgroup.com">
                  info@reliantoperationsgroup.com
                </a>
              )}
            </span>
          </div>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  const cols = [
    {
      head: 'Company',
      links: [
        { label: 'Services', href: '#services' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Service Partners', href: '#partners' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      head: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
      ],
    },
  ]

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo />
          <address className="footer-address">
            Reliant Operations Group, LLC
            <br />
            Grand Rapids, Michigan
            <br />
            <a className="gold" href="mailto:info@reliantoperationsgroup.com">
              info@reliantoperationsgroup.com
            </a>
          </address>
        </div>

        <div className="footer-cols">
          {cols.map((col) => (
            <div key={col.head} className="footer-col">
              <h4>{col.head}</h4>
              {col.links.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Reliant Operations Group, LLC. All rights reserved.</span>
        <span className="footer-tag">Veteran-owned leadership · West Michigan</span>
      </div>
    </footer>
  )
}

function SectionHead({ eyebrow, title, subtitle }) {
  return (
    <div className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p className="muted section-sub">{subtitle}</p>}
    </div>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValueBar />
        <Services />
        <Properties />
        <HowItWorks />
        <WhyReliant />
        <PartnerCTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

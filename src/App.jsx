import { useState, useEffect } from 'react'
import PropertyScene, { HeroBuilding } from './PropertyScene.jsx'
import { Icon } from './Icons.jsx'
import './App.css'

/* Optional brand/photo assets. Drop real files into src/assets/ (see
   src/assets/README-ASSETS.md) and they are used automatically; otherwise the
   built-in fallbacks render. Nothing is imported from the Command Center repo. */
const ASSET_URLS = import.meta.glob('./assets/*.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function asset(filename) {
  const match = Object.keys(ASSET_URLS).find((k) => k.endsWith(`/${filename}`))
  return match ? ASSET_URLS[match] : null
}

const EMBLEM_SRC = asset('reliant-emblem.png') || asset('reliant-logo.png')
const WORDMARK_SRC = asset('reliant-wordmark.png')
const HERO_IMAGE_SRC = asset('hero-commercial-building.jpg')
// Dedicated horizontal lockup for the top-left header (falls back to the
// emblem + text lockup below if the file is missing or fails to load).
const HEADER_LOCKUP_SRC = asset('reliant-header-lockup.png')

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Who We Serve', href: '#who-we-serve' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
]

const TRUST_CARDS = [
  { icon: 'vetted', title: 'Vetted Service Partners', body: 'Reviewed for commercial capability, insurance documentation, and operational fit.' },
  { icon: 'coordination', title: 'Centralized Coordination', body: 'One point of contact for scheduling, communication, and service partner coordination.' },
  { icon: 'proof', title: 'Proof of Work', body: 'Photo documentation and closeout details for completed services.' },
  { icon: 'commercial', title: 'Commercial Focus', body: 'Built for property managers, facility teams, and commercial operators.' },
]

const SERVICES = [
  {
    icon: 'leaf',
    title: 'Grounds & Snow',
    body: 'Landscaping, lawn maintenance, seasonal cleanup, snow removal, ice management, sidewalk clearing, salting, and recurring exterior grounds support.',
  },
  {
    icon: 'parking',
    title: 'Parking Lot & Asphalt',
    body: 'Parking lot sweeping, striping, crack sealing, sealcoating coordination, pothole and patching coordination, pavement marking, and lot maintenance.',
  },
  {
    icon: 'droplet',
    title: 'Exterior Cleaning',
    body: 'Pressure washing, soft washing, building washing, sidewalk cleaning, storefront cleaning, dumpster pad cleaning, gutter cleaning, and surface care.',
  },
  {
    icon: 'sparkles',
    title: 'Janitorial & Floor Care',
    body: 'Office cleaning, restroom service, common area cleaning, hard floor care, carpet care, post-construction cleaning, and recurring janitorial support.',
  },
  {
    icon: 'truck',
    title: 'Trash, Hauling & Facility Support',
    body: 'Trash-outs, bulk item removal, dumpster area cleanup, light facility support, punch-list coordination, minor repair coordination, and specialty property requests.',
  },
]

const SERVE_VISUALS = [
  {
    variant: 'office',
    title: 'Office & Professional',
    body: 'Office parks, professional and medical office buildings, banks, and credit unions.',
  },
  {
    variant: 'retail',
    title: 'Retail & Multi-Tenant',
    body: 'Retail centers, strip malls, shopping centers, restaurants, and multi-tenant commercial sites.',
  },
  {
    variant: 'industrial',
    title: 'Industrial & Facilities',
    body: 'Industrial facilities, warehouses, flex space, and institutional properties.',
  },
  {
    variant: 'mixed',
    title: 'Also Supported',
    body: 'Apartment communities / HOA, municipal properties, churches, schools, and specialty commercial support needs.',
  },
]

const SERVE_ROLES = [
  { icon: 'people', title: 'Property Managers', body: 'Single sites or growing portfolios.' },
  { icon: 'key', title: 'Commercial Property Owners', body: 'Protecting and maintaining asset value.' },
  { icon: 'execute', title: 'Facility Managers', body: 'Keeping buildings running day to day.' },
  { icon: 'grid', title: 'Multi-Site Local Operators', body: 'One point of contact across locations.' },
]

const IDEAL_CLIENTS = [
  'Property managers with multiple sites',
  'Retail centers needing recurring exterior service',
  'Office parks needing grounds, snow, and seasonal support',
  'Industrial properties needing lot, exterior, and facility coordination',
  'Apartment communities needing partner-supported maintenance coordination',
  'Local operators consolidating recurring property services under one team',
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

function Logo() {
  const [shieldFailed, setShieldFailed] = useState(false)
  const useShield = HEADER_LOCKUP_SRC && !shieldFailed

  // Transparent shield emblem (no box) + clean CSS wordmark: shield on the left,
  // RELIANT with OPERATIONS GROUP beneath it. Sits directly on the dark header.
  return (
    <a href="#top" className="brand" aria-label="Reliant Operations Group home">
      {useShield ? (
        <img
          className="brand-shield"
          src={HEADER_LOCKUP_SRC}
          alt=""
          onError={() => setShieldFailed(true)}
        />
      ) : (
        <span className={`brand-mark ${EMBLEM_SRC ? 'has-emblem' : ''}`} aria-hidden="true">
          {EMBLEM_SRC ? (
            <img className="brand-emblem" src={EMBLEM_SRC} alt="" />
          ) : (
            <span className="brand-mark-letter">R</span>
          )}
        </span>
      )}
      <span className="brand-divider" aria-hidden="true" />
      <span className="brand-text">
        <strong>RELIANT</strong>
        <span className="brand-sub">Operations Group</span>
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

        <a href="#contact" className="btn btn-gold header-cta" onClick={() => requestInquiry('client')}>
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
          <a
            href="#contact"
            className="btn btn-gold"
            onClick={() => {
              setMenuOpen(false)
              requestInquiry('client')
            }}
          >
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
          <span className="hero-vet">
            <Icon name="vetted" className="hero-vet-ico" />
            Veteran-Owned
          </span>
          <h1>
            Commercial Property Services, Managed From{' '}
            <span className="gold">Start to Finish.</span>
          </h1>
          <p className="lede">
            Reliant coordinates qualified service partners for commercial properties across
            West Michigan. One accountable partner. Consistent results. Clear documentation.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-gold" onClick={() => requestInquiry('client')}>
              Request a Quote
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="hero-figure">
            {HERO_IMAGE_SRC ? (
              <img
                className="hero-photo"
                src={HERO_IMAGE_SRC}
                alt="Modern commercial office tower at dusk"
              />
            ) : (
              <HeroBuilding className="hero-scene" />
            )}
            <span className="hero-figure-overlay" aria-hidden="true" />
            <span className="hero-figure-grid" aria-hidden="true" />
          </figure>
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
          title="Five Core Service Lanes"
          subtitle="Reliant coordinates the recurring property services commercial sites need most — through one accountable point of contact."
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

function WhoWeServe() {
  return (
    <section className="section section-deep" id="who-we-serve">
      <div className="container">
        <SectionHead
          eyebrow="Who We Serve"
          title="Built for commercial property teams across West Michigan"
          subtitle="Property types and teams Reliant is designed to support — from single buildings to multi-site portfolios."
        />

        <div className="serve-visual-grid">
          {SERVE_VISUALS.map((v) => (
            <article key={v.variant} className="card serve-visual-card">
              <PropertyScene variant={v.variant} className="serve-scene" />
              <div className="serve-visual-body">
                <h3>{v.title}</h3>
                <p className="muted">{v.body}</p>
              </div>
            </article>
          ))}
        </div>

        <h4 className="serve-subhead">Teams we’re designed for</h4>
        <div className="serve-roles">
          {SERVE_ROLES.map((r) => (
            <article key={r.title} className="card role-card">
              <span className="icon-chip sm">
                <Icon name={r.icon} />
              </span>
              <div>
                <h3>{r.title}</h3>
                <p className="muted">{r.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function IdealClient() {
  return (
    <section className="section" id="ideal-client">
      <div className="container ideal-grid">
        <div className="ideal-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> Ideal Client Profile
          </span>
          <h2>Built for teams that need one accountable partner.</h2>
          <p className="muted ideal-body">
            Reliant is built for property teams that need reliable service coordination across
            multiple service lanes — without chasing separate service providers for every request.
          </p>
          <a href="#contact" className="btn btn-gold" onClick={() => requestInquiry('client')}>
            Request a Quote
          </a>
        </div>
        <ul className="ideal-list">
          {IDEAL_CLIENTS.map((item) => (
            <li key={item}>
              <span className="check" aria-hidden="true">
                <Icon name="check" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="section section-deep" id="how-it-works">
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
    <section className="section" id="about">
      <div className="container why-grid">
        <div className="why-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> Why Reliant
          </span>
          <h2>One Partner. Coordinated Property Support.</h2>
          <p className="muted why-body">
            Property teams should not have to chase separate service providers for every service
            need. Reliant brings coordination, service partner review, communication, and
            documentation into one managed process.
          </p>
          <a href="#contact" className="btn btn-gold" onClick={() => requestInquiry('client')}>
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
    <section className="section section-deep" id="partners">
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
          <a href="#contact" className="btn btn-gold" onClick={() => requestInquiry('partner')}>
            Become a Service Partner
          </a>
        </div>
      </div>
    </section>
  )
}

/* Contact / lead intake — client, service partner, and general modes.
   Submits via VITE_CONTACT_FORM_ENDPOINT if configured; otherwise reports that
   the form is not connected (never fakes a successful submission). */
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || ''

const INQUIRY_LABELS = {
  client: 'Client / Quote Request',
  partner: 'Service Partner / QSP Interest',
  general: 'General Question',
}

const PROPERTY_TYPE_OPTIONS = [
  'Office / Professional',
  'Retail / Multi-Tenant',
  'Industrial / Facility',
  'Apartment Community / HOA',
  'Municipal / Institutional',
  'Other Commercial',
]

const SERVICE_NEEDED_OPTIONS = [
  'Grounds & Snow',
  'Parking Lot & Asphalt',
  'Exterior Cleaning',
  'Janitorial & Floor Care',
  'Trash, Hauling & Facility Support',
  'Multiple Services',
  'Other',
]

const TIMELINE_OPTIONS = ['ASAP', 'This Week', 'This Month', 'Planning Ahead']

const SERVICE_LANE_OPTIONS = [
  'Grounds & Snow',
  'Parking Lot & Asphalt',
  'Exterior Cleaning',
  'Janitorial & Floor Care',
  'Trash, Hauling & Facility Support',
  'Other',
]

const EXPERIENCE_OPTIONS = [
  'Commercial-focused',
  'Mixed commercial and residential',
  'Mostly residential, expanding into commercial',
]

const INSURANCE_OPTIONS = ['Insured', 'Can provide COI', 'Need to confirm']

// CTAs across the page ask the contact form to open in a given mode
function requestInquiry(mode) {
  window.dispatchEvent(new CustomEvent('reliant:inquiry', { detail: mode }))
}

function Select({ label, name, options, full }) {
  return (
    <label className={full ? 'full' : ''}>
      {label}
      <select name={name} defaultValue="">
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  )
}

function ContactForm() {
  const [mode, setMode] = useState('client')
  const [status, setStatus] = useState('idle') // idle | submitting | success | error | disconnected

  useEffect(() => {
    const handler = (e) => {
      if (INQUIRY_LABELS[e.detail]) {
        setMode(e.detail)
        setStatus('idle')
      }
    }
    window.addEventListener('reliant:inquiry', handler)
    return () => window.removeEventListener('reliant:inquiry', handler)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    data.append('inquiry_type', INQUIRY_LABELS[mode])
    data.append('source', 'Reliant public website')
    data.append('form_type', 'Contact / Lead Intake')

    if (!CONTACT_ENDPOINT) {
      console.error('[contact] VITE_CONTACT_FORM_ENDPOINT is not set — form is not connected.')
      setStatus('disconnected')
      return
    }

    setStatus('submitting')
    try {
      // FormData sets its own multipart Content-Type — do not set it manually.
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })

      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        const raw = await res.text().catch(() => '')
        let detail = raw
        try {
          detail = JSON.parse(raw)
        } catch {
          /* not JSON — keep raw text */
        }
        console.error('[contact] Formspree returned a non-OK response:', res.status, detail)
        setStatus('error')
      }
    } catch (err) {
      console.error('[contact] Network error submitting the contact form:', err)
      setStatus('error')
    }
  }

  const TOGGLE = [
    ['client', 'Request a Quote'],
    ['partner', 'Service Partner'],
    ['general', 'General Question'],
  ]

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHead
          eyebrow="Get In Touch"
          title="Ready to simplify commercial property services?"
          subtitle="Whether you manage one property, run a growing portfolio, or want to join the service partner network — start here."
        />

        <div className="contact-toggle" role="tablist" aria-label="Inquiry type">
          {TOGGLE.map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              className={`contact-toggle-btn ${mode === key ? 'is-active' : ''}`}
              onClick={() => {
                setMode(key)
                setStatus('idle')
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <form className="card contact-card" id="contact-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Name
              <input type="text" name="name" required placeholder="Your name" autoComplete="name" />
            </label>
            <label>
              Company
              <input type="text" name="company" placeholder="Company name" autoComplete="organization" />
            </label>
            <label>
              Email
              <input type="email" name="email" required placeholder="you@company.com" autoComplete="email" />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" placeholder="(616) 555-0100" autoComplete="tel" />
            </label>

            {mode === 'client' && (
              <>
                <label>
                  Property City
                  <input type="text" name="property_city" placeholder="Grand Rapids" />
                </label>
                <Select label="Property Type" name="property_type" options={PROPERTY_TYPE_OPTIONS} />
                <Select label="Service Needed" name="service_needed" options={SERVICE_NEEDED_OPTIONS} />
                <Select label="Timeline" name="timeline" options={TIMELINE_OPTIONS} />
                <label className="full">
                  Message / Scope Details
                  <textarea name="message" rows="4" placeholder="Tell us about the property, scope, and any details." />
                </label>
              </>
            )}

            {mode === 'partner' && (
              <>
                <label className="full">
                  Service Lanes Offered
                  <div className="checkbox-grid">
                    {SERVICE_LANE_OPTIONS.map((lane) => (
                      <label key={lane} className="checkbox">
                        <input type="checkbox" name="service_lanes_offered" value={lane} />
                        <span>{lane}</span>
                      </label>
                    ))}
                  </div>
                </label>
                <label className="full">
                  Coverage Area
                  <input
                    type="text"
                    name="coverage_area"
                    placeholder="Grand Rapids, Kentwood, Wyoming, Holland, Muskegon, etc."
                  />
                </label>
                <Select label="Commercial Experience" name="commercial_experience" options={EXPERIENCE_OPTIONS} />
                <Select label="Insurance Status" name="insurance_status" options={INSURANCE_OPTIONS} />
                <label className="full">
                  Message / Company Details
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Tell us about your services, coverage area, commercial experience, and capacity."
                  />
                </label>
              </>
            )}

            {mode === 'general' && (
              <label className="full">
                Message
                <textarea name="message" rows="4" required placeholder="How can we help?" />
              </label>
            )}
          </div>

          <div className="form-foot">
            <button type="submit" className="btn btn-gold" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Submit'}
            </button>
            <span className="form-note">
              Or email us directly at{' '}
              <a className="gold" href="mailto:info@reliantoperationsgroup.com">
                info@reliantoperationsgroup.com
              </a>
            </span>
          </div>

          {status === 'disconnected' && (
            <p className="form-status" role="alert">
              Contact form is not connected yet. Please email info@reliantoperationsgroup.com.
            </p>
          )}
          {status === 'success' && (
            <p className="form-status" role="status">
              Thanks — your message was sent. We’ll follow up as soon as possible.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status" role="alert">
              Something went wrong. Please email info@reliantoperationsgroup.com.
            </p>
          )}

          <p className="contact-legal">Reliant Operations Group, LLC · Grand Rapids, Michigan</p>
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
        { label: 'Who We Serve', href: '#who-we-serve' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      head: 'Service Partners',
      links: [
        { label: 'Join the Network', href: '#partners' },
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
      ],
    },
  ]

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo variant="footer" />
          <p className="footer-slogan">
            Property Operations &amp; Contract Management
            <span>Veteran-Owned</span>
          </p>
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
        <WhoWeServe />
        <IdealClient />
        <HowItWorks />
        <WhyReliant />
        <PartnerCTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

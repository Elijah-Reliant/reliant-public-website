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
    body: 'Office parks, professional and medical office buildings, banks and credit unions.',
  },
  {
    variant: 'retail',
    title: 'Retail & Multi-Tenant',
    body: 'Retail centers, strip malls, shopping centers, restaurants, and multi-tenant sites.',
  },
  {
    variant: 'industrial',
    title: 'Industrial & Facilities',
    body: 'Industrial facilities, warehouses, flex space, and institutional properties.',
  },
]

const SERVE_ROLES = [
  { icon: 'people', title: 'Property Managers', body: 'Single sites or growing portfolios.' },
  { icon: 'key', title: 'Commercial Property Owners', body: 'Protecting and maintaining asset value.' },
  { icon: 'execute', title: 'Facility Managers', body: 'Keeping buildings running day to day.' },
  { icon: 'grid', title: 'Multi-Site Local Operators', body: 'One point of contact across locations.' },
]

const PROPERTY_TYPES = [
  { icon: 'commercial', label: 'Office Parks' },
  { icon: 'commercial', label: 'Professional Office Buildings' },
  { icon: 'commercial', label: 'Medical Office Buildings' },
  { icon: 'store', label: 'Retail Centers' },
  { icon: 'store', label: 'Strip Malls / Neighborhood Retail' },
  { icon: 'store', label: 'Shopping Centers' },
  { icon: 'warehouse', label: 'Industrial Facilities' },
  { icon: 'warehouse', label: 'Warehouses' },
  { icon: 'warehouse', label: 'Flex Space' },
  { icon: 'home', label: 'Apartment Communities' },
  { icon: 'home', label: 'Condo / HOA Communities' },
  { icon: 'landmark', label: 'Municipal / Public Facilities' },
  { icon: 'landmark', label: 'Schools / Churches / Institutional Properties' },
  { icon: 'store', label: 'Restaurants / Multi-Tenant Commercial Sites' },
  { icon: 'wrench', label: 'Automotive / Service Businesses' },
  { icon: 'landmark', label: 'Banks / Credit Unions' },
]

const IDEAL_CLIENTS = [
  'Property managers with multiple sites',
  'Retail centers needing recurring exterior service',
  'Office parks needing grounds, snow, and seasonal support',
  'Industrial properties needing lot, exterior, and facility coordination',
  'Apartment communities needing partner-supported maintenance coordination',
  'Local operators who need one accountable point of contact',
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

const HERO_PANEL = [
  { label: 'Service Coordination', status: 'Active' },
  { label: 'Partner Review', status: 'In Review' },
  { label: 'Proof of Work', status: 'Documented' },
  { label: 'Closeout Tracking', status: 'On Track' },
  { label: 'Partner Status', status: 'Confirmed' },
  { label: 'Property Request', status: 'Received' },
]

function Logo({ variant }) {
  // Footer can use a full wordmark image if provided
  if (variant === 'footer' && WORDMARK_SRC) {
    return (
      <a href="#top" className="brand brand-wordmark" aria-label="Reliant Operations Group home">
        <img src={WORDMARK_SRC} alt="Reliant Operations Group" />
      </a>
    )
  }

  return (
    <a href="#top" className="brand" aria-label="Reliant Operations Group home">
      <span className={`brand-mark ${EMBLEM_SRC ? 'has-emblem' : ''}`} aria-hidden="true">
        {EMBLEM_SRC ? (
          <img className="brand-emblem" src={EMBLEM_SRC} alt="" />
        ) : (
          <span className="brand-mark-letter">R</span>
        )}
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
            Reliant coordinates qualified service partners for commercial properties across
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
          <div className="hero-meta">
            <span>West Michigan focused</span>
            <span className="dot" aria-hidden="true" />
            <span>Five core service lanes</span>
            <span className="dot" aria-hidden="true" />
            <span>Veteran-owned leadership</span>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="hero-figure">
            {HERO_IMAGE_SRC ? (
              <img
                className="hero-photo"
                src={HERO_IMAGE_SRC}
                alt="Daytime commercial office building"
              />
            ) : (
              <HeroBuilding className="hero-scene" />
            )}
            <span className="hero-figure-overlay" aria-hidden="true" />
            <span className="hero-figure-grid" aria-hidden="true" />
          </figure>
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
          title="Five Core Service Lanes"
          subtitle="Reliant coordinates the exterior, cleaning, and facility services commercial properties need most — through one accountable point of contact."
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

        <h4 className="serve-subhead">Property types we serve</h4>
        <div className="serve-chips">
          {PROPERTY_TYPES.map((p) => (
            <span key={p.label} className="chip">
              <Icon name={p.icon} className="chip-icon" />
              {p.label}
            </span>
          ))}
        </div>
        <p className="serve-note muted">
          Property types Reliant is built to support — shown to illustrate fit, not as a client list.
        </p>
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
            multiple trades — without chasing separate service providers for every request.
          </p>
          <a href="#contact" className="btn btn-gold">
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
          <h2>One Partner. Multiple Trades.</h2>
          <p className="muted why-body">
            Property teams should not have to chase separate service providers for every service
            need. Reliant brings coordination, service partner review, communication, and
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
    <section className="section section-deep contact-section" id="contact">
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

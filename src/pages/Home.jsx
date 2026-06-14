import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import { services, galleryImages } from '../data/services'
import { CONTACT } from '../data/contact'

const highlights = [
  { icon: '✦', title: 'Women & Girls Specialist', desc: 'Dedicated tailoring exclusively for ladies\' and girls\' ethnic wear.' },
  { icon: '⏱', title: 'Quick Turnaround', desc: 'Most saree & blouse work completed within 24–48 hours.' },
  { icon: '💎', title: 'Affordable Pricing', desc: 'Quality stitching for women at fair, transparent prices.' },
  { icon: '📍', title: 'Convenient Location', desc: 'Easily accessible in Jayanagar, Vidyanagar, Hubli.' },
]

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-bg">
          <img src={galleryImages.hero} alt="" aria-hidden="true" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <span className="hero-badge">Women&apos;s &amp; Girls&apos; Tailoring — Hubli</span>
          <h1>
            Laxmi <em>Tailoring</em>
          </h1>
          <p className="hero-tagline">
            Expert jigjog stitching, pico fall finishing &amp; alterations —
            exclusively for women and girls. Sarees, blouses, cholis &amp; more.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Visit Us Today
            </Link>
            <a href={CONTACT.tel} className="btn btn-ghost">
              Call {CONTACT.phone}
            </a>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      <section className="section services-preview">
        <div className="section-header">
          <span className="section-label">What We Do</span>
          <h2>Our Services</h2>
          <p>Specialized stitching for women&apos;s sarees, blouses, cholis &amp; girls&apos; wear.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="section about-strip">
        <div className="about-strip-grid">
          <div className="about-strip-image">
            <img src={galleryImages.workshop} alt="Pico fall and jigjog stitching work at Laxmi Tailoring" />
            <div className="about-strip-accent">
              <img src={galleryImages.accent} alt="Saree pico fall finishing detail" />
            </div>
          </div>
          <div className="about-strip-text">
            <span className="section-label">About Us</span>
            <h2>Stitching for Women &amp; Girls</h2>
            <p>
              At <strong>Laxmi Tailoring</strong>, we specialise in stitching
              services exclusively for women and girls. Located in the heart of
              Vidyanagar, Hubli, we are trusted for jigjog work on sarees,
              flawless pico falls, and precise blouse &amp; choli alterations.
            </p>
            <p>
              Whether it&apos;s your mother&apos;s silk saree needing a fresh pico fall,
              your daughter&apos;s school frock, or a bridal blouse requiring the
              perfect fit — our experienced tailors care for every woman&apos;s
              garment with skill and attention.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="section highlights">
        <div className="highlights-grid">
          {highlights.map(({ icon, title, desc }) => (
            <div key={title} className="highlight-card">
              <span className="highlight-icon" aria-hidden="true">{icon}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section location-preview">
        <div className="location-card">
          <div className="location-info">
            <span className="section-label">Find Us</span>
            <h2>Visit Our Shop</h2>
            <address>
              {CONTACT.address}
            </address>
            <p className="location-hours">{CONTACT.hours}</p>
            <a href={CONTACT.tel} className="location-phone">
              {CONTACT.phoneDisplay}
            </a>
          </div>
          <div className="location-map">
            <iframe
              title="Laxmi Tailoring location map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

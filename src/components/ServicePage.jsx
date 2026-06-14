import { Link } from 'react-router-dom'
import { CONTACT } from '../data/contact'

export default function ServicePage({ service, gallery = [] }) {
  return (
    <div className="service-page">
      <section className="page-hero" style={{ backgroundImage: `url(${service.image})` }}>
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{service.name}</span>
          </nav>
          <h1>{service.name}</h1>
          <p className="page-hero-sub">{service.tagline}</p>
        </div>
      </section>

      <section className="section service-detail">
        <div className="service-detail-grid">
          <div className="service-detail-text">
            <span className="section-label">Our Service</span>
            <h2>What We Offer</h2>
            <p className="lead">{service.shortDesc}</p>
            <ul className="feature-list">
              {service.features.map((feature) => (
                <li key={feature}>
                  <span className="feature-check" aria-hidden="true">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="cta-row">
              <a href={CONTACT.tel} className="btn btn-primary">
                Call {CONTACT.phone}
              </a>
              <a
                href={CONTACT.whatsapp}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="service-detail-image">
            <img src={service.image} alt={`${service.name} for women and girls at Laxmi Tailoring`} />
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section gallery-section">
          <div className="section-header">
            <span className="section-label">Gallery</span>
            <h2>Our Work</h2>
            <p>Our work on women&apos;s sarees, blouses &amp; girls&apos; garments.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((src, i) => (
              <div key={src} className="gallery-item">
                <img src={src} alt={`Women's ${service.name} work sample ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section cta-banner">
        <div className="cta-banner-inner">
          <h2>Ready to get started?</h2>
          <p>Bring your sarees, blouses &amp; girls&apos; wear to Jayanagar 1 Cross, Vidyanagar, Hubli.</p>
          <a href={CONTACT.tel} className="btn btn-light">
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  )
}

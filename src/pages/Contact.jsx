import { CONTACT } from '../data/contact'
import { galleryImages } from '../data/services'

export default function Contact() {
  return (
    <div className="contact-page">
      <section className="page-hero page-hero--short" style={{ backgroundImage: `url(${galleryImages.hero})` }}>
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Contact Us</h1>
          <p className="page-hero-sub">
            Visit us with your sarees, blouses &amp; girls&apos; wear — we&apos;re here to help.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">📞</span>
              <h3>Phone</h3>
              <p>Call for saree, blouse &amp; girls&apos; wear stitching enquiries.</p>
              <a href={CONTACT.tel} className="contact-card-link">
                {CONTACT.phoneDisplay}
              </a>
            </div>

            <div className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">💬</span>
              <h3>WhatsApp</h3>
              <p>Share photos of your saree, blouse or girls&apos; dress for a quote.</p>
              <a
                href={CONTACT.whatsapp}
                className="contact-card-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">📍</span>
              <h3>Address</h3>
              <p>Bring your women&apos;s &amp; girls&apos; garments during business hours.</p>
              <address className="contact-card-link contact-card-address">
                {CONTACT.address}
              </address>
            </div>

            <div className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">🕐</span>
              <h3>Working Hours</h3>
              <p>Open six days a week for ladies&apos; &amp; girls&apos; tailoring.</p>
              <span className="contact-card-link">{CONTACT.hours}</span>
              <span className="contact-card-note">Sunday: Closed</span>
            </div>
          </div>

          <div className="contact-map-wrap">
            <h2>Find Us on the Map</h2>
            <p>Jayanagar 1st Cross, Vidyanagar, Hubli – 580021</p>
            <div className="contact-map">
              <iframe
                title="Laxmi Tailoring location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}`}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

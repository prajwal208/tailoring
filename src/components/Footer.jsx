import { Link } from 'react-router-dom'
import { CONTACT } from '../data/contact'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src="/logo.svg" alt="" className="logo-img" aria-hidden="true" />
            Laxmi Tailoring
          </Link>
          <p>
            Trusted women&apos;s &amp; girls&apos; tailoring in Hubli — jigjog stitching,
            pico fall, and blouse alterations crafted with care.
          </p>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li><Link to="/jigjog">Jigjog Stitching</Link></li>
            <li><Link to="/picofall">Pico Fall</Link></li>
            <li><Link to="/alteration">Alteration</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <ul>
            <li>
              <a href={CONTACT.tel}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </li>
            <li>{CONTACT.address}</li>
            <li>{CONTACT.hours}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} Laxmi Tailoring. All rights reserved.</p>
        <p>Jayanagar 1 Cross, Vidyanagar, Hubli – 580021</p>
      </div>
    </footer>
  )
}

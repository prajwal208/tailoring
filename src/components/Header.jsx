import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CONTACT } from '../data/contact'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/jigjog', label: 'Jigjog' },
  { to: '/picofall', label: 'Pico Fall' },
  { to: '/alteration', label: 'Alteration' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <img src="/logo.svg" alt="" className="logo-img" aria-hidden="true" />
          <span className="logo-text">
            <strong>Laxmi</strong> Tailoring
          </span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Main navigation">
          <ul className="nav-list">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <a href={CONTACT.tel} className="header-cta">
          <span className="header-cta-icon" aria-hidden="true">📞</span>
          <span>{CONTACT.phone}</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

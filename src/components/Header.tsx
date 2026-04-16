import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sl-header">
      <div className="sl-header__inner">
        <Link to="/" className="sl-header__brand" onClick={() => setOpen(false)}>
          <span>Sirius</span>
          <span className="sl-header__brand-accent">Logics</span>
        </Link>
        <button
          className="sl-header__toggle"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`sl-header__nav ${open ? 'sl-header__nav--open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                'sl-header__link' + (isActive ? ' sl-header__link--active' : '')
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="btn btn--primary sl-header__cta"
            onClick={() => setOpen(false)}
          >
            Get in Touch
          </Link>
        </nav>
      </div>
    </header>
  );
}


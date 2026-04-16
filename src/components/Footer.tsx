import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="sl-footer">
      <div className="sl-footer__glow" aria-hidden />
      <div className="container sl-footer__inner">
        <div className="sl-footer__grid">
          <div className="sl-footer__brand">
            <Link to="/" className="sl-footer__logo">
              <span>Sirius</span>
              <span className="sl-footer__logo-accent">Logics</span>
            </Link>
            <p>
              AI-powered software and web solutions built with .NET, React, SQL, and PostgreSQL.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/services#dotnet">.NET Development</Link></li>
              <li><Link to="/services#react">React Frontend</Link></li>
              <li><Link to="/services#data">SQL &amp; PostgreSQL</Link></li>
              <li><Link to="/services#ai">AI-Powered Builds</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p>
              <a href="mailto:siriuslogics@gmail.com">siriuslogics@gmail.com</a>
            </p>
          </div>
        </div>
        <div className="sl-footer__bottom">
          <p>© {year} SiriusLogics. All rights reserved.</p>
          <div className="sl-footer__links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


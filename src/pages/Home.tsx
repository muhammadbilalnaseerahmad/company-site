import { Link } from 'react-router-dom';
import './Home.css';

const services = [
  {
    title: '.NET & Backend',
    desc: 'Robust, scalable .NET services and APIs with AI-assisted architecture and testing.',
    icon: '◆',
  },
  {
    title: 'React & Frontend',
    desc: 'Modern React interfaces with clean UX and AI-powered development workflows.',
    icon: '◇',
  },
  {
    title: 'SQL & PostgreSQL',
    desc: 'Data modelling, optimization, and analytics on SQL Server and PostgreSQL.',
    icon: '▣',
  },
  {
    title: 'AI-Powered Delivery',
    desc: 'Every project uses AI tools for speed, quality, and better documentation.',
    icon: '✦',
  },
];

export function Home() {
  return (
    <div className="home starfield">
      <section className="hero">
        <div className="container hero__inner">
          <p className="hero__badge">AI-Powered Software &amp; Web Services</p>
          <h1 className="hero__title">
            Where <span className="hero__accent">Sirius</span> meets logic.
          </h1>
          <p className="hero__sub">
            SiriusLogics builds AI-powered web and software solutions using .NET, React, SQL, and
            PostgreSQL—for brighter outcomes and smarter code.
          </p>
          <div className="hero__actions">
            <Link to="/services" className="btn btn--primary">
              Our Services
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="section home__services">
        <div className="container">
          <div className="page-head">
            <h2>What We Offer</h2>
            <p>
              Full‑stack and data services, delivered with AI‑augmented development for reliability
              and speed.
            </p>
          </div>
          <div className="service-cards">
            {services.map((s) => (
              <article key={s.title} className="service-card">
                <span className="service-card__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to="/services" className="service-card__link">
                  Learn more →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


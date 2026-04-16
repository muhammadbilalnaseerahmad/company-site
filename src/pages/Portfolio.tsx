import { Link } from 'react-router-dom';
import './Portfolio.css';

const projects = [
  {
    title: 'Enterprise API Platform',
    stack: '.NET, PostgreSQL, React',
    desc: 'High‑throughput API platform with admin dashboard, monitoring, and AI‑assisted testing.',
  },
  {
    title: 'Analytics Dashboard',
    stack: 'React, TypeScript, SQL',
    desc: 'Real‑time analytics for business metrics with custom reporting and role‑based access.',
  },
  {
    title: 'E‑commerce Backend',
    stack: '.NET, SQL Server',
    desc: 'Order processing, inventory, and integrations with third‑party payment and shipping.',
  },
];

export function Portfolio() {
  return (
    <div className="portfolio starfield">
      <section className="section portfolio__hero">
        <div className="container page-head">
          <h1>Portfolio</h1>
          <p>A glimpse of the kinds of systems we build with .NET, React, SQL, and PostgreSQL.</p>
        </div>
      </section>
      <section className="section portfolio__list">
        <div className="container">
          <div className="portfolio-grid">
            {projects.map((p) => (
              <article key={p.title} className="portfolio-card">
                <header>
                  <h3>{p.title}</h3>
                  <p className="portfolio-card__stack">{p.stack}</p>
                </header>
                <p>{p.desc}</p>
              </article>
            ))}
          </div>
          <div className="portfolio__cta">
            <p>Have a similar project in mind?</p>
            <Link to="/contact" className="btn btn--primary">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


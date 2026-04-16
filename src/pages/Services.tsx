import { Link } from 'react-router-dom';
import './Services.css';

const sections = [
  {
    id: 'dotnet',
    title: '.NET Development',
    tag: 'Backend & APIs',
    points: [
      'REST and GraphQL APIs with ASP.NET Core',
      'Clean architecture with AI‑assisted patterns',
      'Authentication, authorization, and security best practices',
      'Cloud‑ready deployments',
    ],
  },
  {
    id: 'react',
    title: 'React & Frontend',
    tag: 'Modern UI',
    points: [
      'React + TypeScript single‑page apps',
      'Responsive, accessible interfaces',
      'Dashboards and admin consoles',
      'Performance tuning and UX refinement',
    ],
  },
  {
    id: 'data',
    title: 'SQL & PostgreSQL',
    tag: 'Data & Databases',
    points: [
      'Schema design and migrations',
      'Query optimization and indexing',
      'Reporting and analytics',
      'Integration with APIs and services',
    ],
  },
  {
    id: 'ai',
    title: 'AI‑Powered Delivery',
    tag: 'How We Work',
    points: [
      'AI‑assisted design and architecture',
      'Code generation with human review',
      'Automated testing and documentation',
      'Faster delivery with consistent quality',
    ],
  },
];

export function Services() {
  return (
    <div className="services starfield">
      <section className="section services__hero">
        <div className="container page-head">
          <h1>Services</h1>
          <p>
            Web and software solutions built with .NET, React, SQL, and PostgreSQL—delivered using
            AI‑powered tools.
          </p>
        </div>
      </section>
      <section className="section services__list">
        <div className="container">
          {sections.map((s) => (
            <article key={s.id} id={s.id} className="service-detail">
              <span className="service-detail__tag">{s.tag}</span>
              <h2>{s.title}</h2>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="section services__cta">
        <div className="container page-head">
          <h2>Not sure where to start?</h2>
          <p>Share your idea—we’ll help define the right stack and scope.</p>
          <Link to="/contact" className="btn btn--primary">
            Talk to us
          </Link>
        </div>
      </section>
    </div>
  );
}


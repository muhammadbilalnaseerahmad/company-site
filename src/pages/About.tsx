import { Link } from 'react-router-dom';
import './About.css';

export function About() {
  return (
    <div className="about starfield">
      <section className="section about__hero">
        <div className="container">
          <div className="page-head">
            <h1>About SiriusLogics</h1>
            <p>
              Named after the brightest star in the night sky, we aim to be the brightest choice for
              your software and web projects.
            </p>
          </div>
        </div>
      </section>
      <section className="section about__body">
        <div className="container about__grid">
          <div>
            <h2>Who we are</h2>
            <p>
              SiriusLogics is a software services company focused on AI‑powered web and backend
              solutions. We build systems using .NET, React, SQL Server, and PostgreSQL, and we use
              AI tools throughout design, development, and testing.
            </p>
            <p>
              Our goal is simple: deliver reliable, modern software with clear communication and a
              long‑term partnership mindset.
            </p>
            <Link to="/contact" className="btn btn--primary">
              Work with us
            </Link>
          </div>
          <div className="about__orb" aria-hidden />
        </div>
      </section>
    </div>
  );
}


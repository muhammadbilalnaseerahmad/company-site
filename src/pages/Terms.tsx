import { Link } from 'react-router-dom';
import './Legal.css';

export function Terms() {
  const updated = '2026-02-23';

  return (
    <div className="legal starfield">
      <section className="section legal__hero">
        <div className="container page-head">
          <h1>Terms of Service</h1>
        </div>
      </section>
      <section className="section legal__body">
        <div className="container legal__content">
          <p className="legal__updated">Last updated: {updated}</p>
          <p>
            By using the SiriusLogics website or engaging our services, you agree to these brief
            terms.
          </p>
          <h2>Services</h2>
          <p>
            We provide software and web development services, typically defined in separate
            agreements or statements of work. Those documents govern specific deliverables,
            timelines, and responsibilities.
          </p>
          <h2>Use of this site</h2>
          <p>
            You agree not to misuse this site, attempt to gain unauthorized access, or use it to
            transmit harmful content.
          </p>
          <h2>Contact</h2>
          <p>
            For questions about these terms, email us at{' '}
            <a href="mailto:siriuslogics@gmail.com">siriuslogics@gmail.com</a>.
          </p>
          <Link to="/" className="btn btn--outline">
            Back to home
          </Link>
        </div>
      </section>
    </div>
  );
}


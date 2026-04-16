import { Link } from 'react-router-dom';
import './Legal.css';

export function Privacy() {
  const updated = '2026-02-23';

  return (
    <div className="legal starfield">
      <section className="section legal__hero">
        <div className="container page-head">
          <h1>Privacy Policy</h1>
        </div>
      </section>
      <section className="section legal__body">
        <div className="container legal__content">
          <p className="legal__updated">Last updated: {updated}</p>
          <p>
            SiriusLogics respects your privacy. This page briefly explains what information we may
            collect when you contact us and how we use it.
          </p>
          <h2>Information we collect</h2>
          <p>
            When you send us a message, we may collect details such as your name, email address, and
            any project information you choose to share.
          </p>
          <h2>How we use information</h2>
          <p>
            We use this information only to respond to your inquiries, discuss potential work, and
            improve our services. We do not sell your personal information.
          </p>
          <h2>Contact</h2>
          <p>
            If you have questions about this policy, contact us at{' '}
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


import { useState } from 'react';
import './Contact.css';

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="contact starfield">
      <section className="section contact__hero">
        <div className="container page-head">
          <h1>Contact</h1>
          <p>Tell us about your project, and we’ll get back to you soon.</p>
        </div>
      </section>
      <section className="section contact__body">
        <div className="container contact__grid">
          <div>
            <h2>Get in touch</h2>
            <p>
              Share a bit about what you want to build—tech stack, timelines, or just the idea. We’ll
              follow up with next steps.
            </p>
            <p>
              Email:{' '}
              <a href="mailto:siriuslogics@gmail.com">siriuslogics@gmail.com</a>
            </p>
          </div>
          <div className="contact__card">
            {sent ? (
              <div className="contact__success">
                <h3>Message sent</h3>
                <p>Thanks for reaching out. We’ll respond as soon as we can.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={onSubmit}>
                <label htmlFor="name">Name</label>
                <input id="name" name="name" required placeholder="Your name" />
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required placeholder="you@example.com" />
                <label htmlFor="company">Company (optional)</label>
                <input id="company" name="company" placeholder="Company name" />
                <label htmlFor="message">Project details</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="What would you like to build?"
                />
                <button type="submit" className="btn btn--primary">
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}


import { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Newsletter() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setFeedback({
        type: 'error',
        message: 'Please enter your email address to subscribe.',
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address (for example, name@domain.com).',
      });
      return;
    }

    setFeedback({
      type: 'success',
      message: 'Welcome to ÉLVARA. You are now subscribed to our private journal.',
    });
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="section newsletter-section"
      aria-labelledby="newsletter-heading"
    >
      <div className="container">
        <div className="newsletter-inner">
          <span className="eyebrow">Private Journal</span>
          <h2 id="newsletter-heading" className="newsletter-title">
            Stay in the World of ÉLVARA
          </h2>
          <p className="newsletter-description">
            Be the first to discover new collections, timeless essentials and
            exclusive updates.
          </p>

          <form
            className="newsletter-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Newsletter subscription"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (feedback.type) setFeedback({ type: '', message: '' });
              }}
              aria-invalid={feedback.type === 'error'}
              aria-describedby="newsletter-feedback"
            />
            <button type="submit" className="newsletter-submit">
              Subscribe
            </button>
          </form>

          <p
            id="newsletter-feedback"
            className={`newsletter-feedback${
              feedback.type ? ` is-${feedback.type}` : ''
            }`}
            role="status"
            aria-live="polite"
          >
            {feedback.message}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;

import { useState } from 'react';
import { Check } from 'lucide-react';
import './Newsletter.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email address.');
      setIsSubscribed(false);
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address.');
      setIsSubscribed(false);
      return;
    }

    setError('');
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <section className="section newsletter-section" id="newsletter">
      <div className="container newsletter-inner">
        <span className="eyebrow">Private Invitation</span>
        <h2 className="newsletter-title">A Little More Elegance.</h2>
        <p className="newsletter-description">
          Be the first to discover new collections, exclusive edits, and stories from
          VÉNORA.
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
          <div className="newsletter-input-group">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address"
              aria-label="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
            />
            <button type="submit" className="btn btn-primary newsletter-btn">
              Subscribe
            </button>
          </div>

          {error && (
            <p className="newsletter-feedback is-error" role="alert">
              {error}
            </p>
          )}

          {isSubscribed && (
            <p className="newsletter-feedback is-success" role="status">
              <Check size={15} strokeWidth={1.75} />
              <span>
                Thank you for subscribing. Welcome to the world of VÉNORA.
              </span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Newsletter;

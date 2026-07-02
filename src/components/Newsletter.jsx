import { useState } from 'react';
import { Check } from 'lucide-react';
import Reveal from './Reveal.jsx';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    // No backend wired up — this is a front-end-only demo state
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <section className="section newsletter">
      <div className="glow-blob newsletter-glow" aria-hidden="true" />

      <div className="container newsletter-inner">
        <Reveal as="div" className="newsletter-content">
          {/* Edit heading / copy in src/components/Newsletter.jsx */}
          <h2 className="section-title">Good skin days start here.</h2>
          <p className="section-subtitle">
            Get first access to new arrivals, skincare tips, restocks, and exclusive offers.
          </p>

          {isSubscribed ? (
            <div className="newsletter-success" role="status">
              <span className="newsletter-success-icon">
                <Check size={18} strokeWidth={2.2} />
              </span>
              You're on the list. Welcome to Beauty Velor.
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="newsletter-input"
              />
              <button type="submit" className="btn btn-primary newsletter-btn">
                Join the Velor List
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

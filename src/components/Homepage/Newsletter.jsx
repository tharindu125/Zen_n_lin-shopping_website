import { useState } from 'react';
import { FaPaperPlane, FaCheck } from 'react-icons/fa';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Simulate subscription
    setIsSubmitted(true);
    setError('');
    setEmail('');

    // Reset after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-content">
          <div className="newsletter-text">
            <h2 className="newsletter-title">Subscribe to Our Newsletter</h2>
            <p className="newsletter-description">
              Get the latest updates on new products, exclusive offers, and special discounts
              delivered straight to your inbox.
            </p>
          </div>

          <form className="newsletter-form" onSubmit={handleSubmit}>
            {isSubmitted ? (
              <div className="newsletter-success">
                <FaCheck className="success-icon" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <>
                <div className="newsletter-input-wrapper">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    className={error ? 'error' : ''}
                  />
                  <button type="submit" className="newsletter-btn">
                    <FaPaperPlane />
                    <span>Subscribe</span>
                  </button>
                </div>
                {error && <span className="newsletter-error">{error}</span>}
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

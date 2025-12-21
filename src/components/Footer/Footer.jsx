import React from 'react';
import './Footer.css';
import { FaFacebook, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Brand & Logo Section - Wider Section */}
        <div className="footer-section brand-section-container">
          <div className="brand-section">
            <h2 className="logo">Zen n Lin</h2>
            <p className="tagline">Zen n lin was born from a simple vision: to create an online shopping platform that combines quality,
                variety, and exceptional customer service. What started as a small venture in 2025 has grown into a trusted marketplace
                serving thousands of happy customers.</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3 className="section-title">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/categories">Categories</a></li>
            <li><a href="/new-arrivals">New Arrivals</a></li>
            <li><a href="/best-sellers">Best Sellers</a></li>
            <li><a href="/sale">Sale</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="footer-section">
          <h3 className="section-title">Customer Service</h3>
          <ul className="footer-links">
            <li><a href="/help-center">Help Center</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/shipping">Shipping Info</a></li>
            <li><a href="/returns">Returns & Exchanges</a></li>
            <li><a href="/faqs">FAQs</a></li>
          </ul>
        </div>

        {/* Legal & Policies */}
        <div className="footer-section">
          <h3 className="section-title">Legal</h3>
          <ul className="footer-links">
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
            <li><a href="/cookies">Cookie Policy</a></li>
          </ul>
        </div>

      </div>

      {/* Social & Payment Section */}
      <div className="footer-bottom">
        <div className="social-icons">
          <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
          <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://twitter.com" aria-label="Twitter"><FaTwitter /></a>
          <a href="https://pinterest.com" aria-label="Pinterest"><FaPinterest /></a>
        </div>

        <div className="payment-methods">
          <span className="payment-icon visa">Visa</span>
          <span className="payment-icon mastercard">Mastercard</span>
          <span className="payment-icon paypal">PayPal</span>
          <span className="payment-icon apple-pay">Apple Pay</span>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} Zen & Lin. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
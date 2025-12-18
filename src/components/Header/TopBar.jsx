import { FaHeadset, FaQuestionCircle, FaEnvelope, FaPhone } from 'react-icons/fa';

const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="top-bar-container">
        <div className="top-bar-left">
          <a href="/help" className="top-bar-link">
            <FaQuestionCircle className="top-bar-icon" />
            <span>Help</span>
          </a>
          <a href="/support" className="top-bar-link">
            <FaHeadset className="top-bar-icon" />
            <span>Support</span>
          </a>
          <a href="/contact" className="top-bar-link">
            <FaEnvelope className="top-bar-icon" />
            <span>Contact</span>
          </a>
        </div>
        <div className="top-bar-right">
          <a href="tel:+94711152221" className="top-bar-phone">
            <FaPhone className="top-bar-icon" />
            <span>+94 71 115 2221</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

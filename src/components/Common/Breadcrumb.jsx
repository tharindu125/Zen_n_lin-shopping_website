import { FaHome, FaChevronRight } from 'react-icons/fa';
import './Breadcrumb.css';

const Breadcrumb = ({ items }) => {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <a href="/" className="breadcrumb-link home">
            <FaHome />
            <span>Home</span>
          </a>
        </li>
        {items.map((item, index) => (
          <li key={index} className="breadcrumb-item">
            <FaChevronRight className="breadcrumb-separator" />
            {index === items.length - 1 ? (
              <span className="breadcrumb-current">{item.label}</span>
            ) : (
              <a href={item.href} className="breadcrumb-link">
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;

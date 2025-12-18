import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaSearch,
  FaBars,
  FaTimes,
  FaSignInAlt,
  FaUserPlus,
  FaHistory,
  FaSignOutAlt,
  FaChevronDown,
} from 'react-icons/fa';

const MainHeader = ({ cartCount, onMenuToggle, isMobileMenuOpen }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);

  // Mock authentication state - replace with actual auth logic
  const isLoggedIn = false;
  const userName = 'John Doe';

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'fancy-items', label: 'Fancy Items' },
    { value: 'stationery', label: 'Stationery' },
    { value: 'machinery', label: 'Machinery & Equipment' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery, 'in category:', selectedCategory);
  };

  return (
    <div className="main-header">
      <div className="main-header-container">
        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-toggle" onClick={onMenuToggle} aria-label="Toggle menu">
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-text">Zen n lin</span>
          <span className="logo-tagline">The Best Online Shopping Platform</span>
        </Link>

        {/* Search Bar */}
        <form className="search-bar" onSubmit={handleSearch}>
          <select
            className="search-category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            className="search-input"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button" aria-label="Search">
            <FaSearch />
          </button>
        </form>

        {/* Header Actions */}
        <div className="header-actions">
          {/* Account Dropdown */}
          <div
            className="header-action account-dropdown-wrapper"
            onMouseEnter={() => setIsAccountDropdownOpen(true)}
            onMouseLeave={() => setIsAccountDropdownOpen(false)}
          >
            <button className="header-action-btn" aria-label="Account">
              <FaUser className="header-action-icon" />
              <span className="header-action-text">Account</span>
              <FaChevronDown className={`header-action-arrow ${isAccountDropdownOpen ? 'rotated' : ''}`} />
            </button>

            {/* Account Dropdown Menu */}
            {isAccountDropdownOpen && (
              <div className="account-dropdown">
                {isLoggedIn ? (
                  <>
                    <div className="account-dropdown-header">
                      <FaUser className="account-dropdown-avatar" />
                      <span className="account-dropdown-name">{userName}</span>
                    </div>
                    <div className="account-dropdown-divider"></div>
                    <Link to="/account" className="account-dropdown-item">
                      <FaUser />
                      <span>My Account</span>
                    </Link>
                    <Link to="/orders" className="account-dropdown-item">
                      <FaHistory />
                      <span>Order History</span>
                    </Link>
                    <Link to="/wishlist" className="account-dropdown-item">
                      <FaHeart />
                      <span>Wishlist</span>
                    </Link>
                    <div className="account-dropdown-divider"></div>
                    <Link to="/logout" className="account-dropdown-item logout">
                      <FaSignOutAlt />
                      <span>Logout</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <div className="account-dropdown-header guest">
                      <span>Welcome to Zen n lin</span>
                    </div>
                    <div className="account-dropdown-auth-buttons">
                      <Link to="/login" className="account-dropdown-btn login">
                        <FaSignInAlt />
                        <span>Login</span>
                      </Link>
                      <Link to="/register" className="account-dropdown-btn register">
                        <FaUserPlus />
                        <span>Register</span>
                      </Link>
                    </div>
                    <div className="account-dropdown-divider"></div>
                    <Link to="/account" className="account-dropdown-item">
                      <FaUser />
                      <span>My Account</span>
                    </Link>
                    <Link to="/orders" className="account-dropdown-item">
                      <FaHistory />
                      <span>Order History</span>
                    </Link>
                    <Link to="/wishlist" className="account-dropdown-item">
                      <FaHeart />
                      <span>Wishlist</span>
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <Link to="/wishlist" className="header-action" aria-label="Wishlist">
            <FaHeart className="header-action-icon" />
            <span className="header-action-text">Wishlist</span>
          </Link>
          <Link to="/cart" className="header-action cart-action" aria-label="Cart">
            <FaShoppingCart className="header-action-icon" />
            <span className="header-action-text">Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;

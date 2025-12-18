import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaChevronDown,
  FaChevronRight,
  FaTimes,
  FaTshirt,
  FaGem,
  FaPencilAlt,
  FaTools,
  FaUser,
  FaHeart,
  FaHistory,
  FaShoppingCart,
  FaSignInAlt,
  FaUserPlus,
} from 'react-icons/fa';

const Navigation = ({ isMobileMenuOpen, onClose }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);

  const categoryIcons = {
    clothing: FaTshirt,
    'fancy-items': FaGem,
    stationery: FaPencilAlt,
    machinery: FaTools,
  };

  const navigationItems = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'shop', label: 'Shop', href: '/shop' },
    {
      id: 'categories',
      label: 'Categories',
      hasDropdown: true,
      megaMenu: true,
      children: [
        {
          id: 'clothing',
          label: 'Clothing',
          href: '/categories/clothing',
          icon: 'clothing',
          children: [
            { id: 'mens', label: "Men's Clothing", href: '/categories/clothing/mens' },
            { id: 'womens', label: "Women's Clothing", href: '/categories/clothing/womens' },
            { id: 'kids', label: "Kids' Clothing", href: '/categories/clothing/kids' },
          ],
        },
        {
          id: 'fancy-items',
          label: 'Fancy Items',
          href: '/categories/fancy-items',
          icon: 'fancy-items',
          children: [
            { id: 'jewelry', label: 'Jewelry', href: '/categories/fancy-items/jewelry' },
            { id: 'accessories', label: 'Accessories', href: '/categories/fancy-items/accessories' },
            { id: 'decorative', label: 'Decorative Items', href: '/categories/fancy-items/decorative' },
          ],
        },
        {
          id: 'stationery',
          label: 'Stationery',
          href: '/categories/stationery',
          icon: 'stationery',
          children: [
            { id: 'office', label: 'Office Supplies', href: '/categories/stationery/office' },
            { id: 'writing', label: 'Writing Materials', href: '/categories/stationery/writing' },
            { id: 'art', label: 'Art Supplies', href: '/categories/stationery/art' },
          ],
        },
        {
          id: 'machinery',
          label: 'Machinery & Equipment',
          href: '/categories/machinery',
          icon: 'machinery',
          children: [
            { id: 'power-tools', label: 'Power Tools', href: '/categories/machinery/power-tools' },
            { id: 'hand-tools', label: 'Hand Tools', href: '/categories/machinery/hand-tools' },
            { id: 'industrial', label: 'Industrial Equipment', href: '/categories/machinery/industrial' },
          ],
        },
      ],
    },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact' },
  ];

  const handleMouseEnter = (id) => {
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const toggleMobileSubmenu = (id) => {
    setActiveMobileSubmenu(activeMobileSubmenu === id ? null : id);
  };

  const renderCategoryIcon = (iconKey) => {
    const IconComponent = categoryIcons[iconKey];
    return IconComponent ? <IconComponent className="category-icon" /> : null;
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="navigation desktop-nav">
        <div className="navigation-container">
          {/* All Categories Button */}
          <div
            className="all-categories"
            onMouseEnter={() => handleMouseEnter('all-categories')}
            onMouseLeave={handleMouseLeave}
          >
            <button className="all-categories-btn">
              <span>All Categories</span>
              <FaChevronDown className={`dropdown-icon ${activeDropdown === 'all-categories' ? 'rotated' : ''}`} />
            </button>
            {activeDropdown === 'all-categories' && (
              <div className="mega-menu all-categories-menu">
                {navigationItems
                  .find((item) => item.id === 'categories')
                  ?.children.map((category) => (
                    <div key={category.id} className="mega-menu-column">
                      <Link to={category.href} className="mega-menu-title">
                        {renderCategoryIcon(category.icon)}
                        {category.label}
                      </Link>
                      <ul className="mega-menu-list">
                        {category.children?.map((subItem) => (
                          <li key={subItem.id}>
                            <Link to={subItem.href}>{subItem.label}</Link>
                          </li>
                        ))}
                      </ul>
                      <Link to={category.href} className="view-all-link">
                        View All {category.label}
                        <FaChevronRight className="view-all-icon" />
                      </Link>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Main Navigation Links */}
          <ul className="nav-list">
            {navigationItems.map((item) => (
              <li
                key={item.id}
                className={`nav-item ${item.hasDropdown ? 'has-dropdown' : ''}`}
                onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.id)}
                onMouseLeave={handleMouseLeave}
              >
                {item.hasDropdown ? (
                  <span className="nav-link">
                    {item.label}
                    <FaChevronDown className={`dropdown-icon ${activeDropdown === item.id ? 'rotated' : ''}`} />
                  </span>
                ) : (
                  <Link to={item.href || '/'} className="nav-link">
                    {item.label}
                  </Link>
                )}
                {item.hasDropdown && activeDropdown === item.id && (
                  <div className="mega-menu">
                    {item.children?.map((category) => (
                      <div key={category.id} className="mega-menu-column">
                        <Link to={category.href} className="mega-menu-title">
                          {renderCategoryIcon(category.icon)}
                          {category.label}
                        </Link>
                        <ul className="mega-menu-list">
                          {category.children?.map((subItem) => (
                            <li key={subItem.id}>
                              <Link to={subItem.href}>{subItem.label}</Link>
                            </li>
                          ))}
                        </ul>
                        <Link to={category.href} className="view-all-link">
                          View All {category.label}
                          <FaChevronRight className="view-all-icon" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div className={`mobile-nav-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={onClose} />

      {/* Mobile Navigation */}
      <nav className={`navigation mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <span className="mobile-nav-title">Menu</span>
          <button className="mobile-nav-close" onClick={onClose} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        {/* Mobile User Account Section */}
        <div className="mobile-user-section">
          <div className="mobile-user-header">
            <FaUser className="mobile-user-icon" />
            <span>Account</span>
          </div>
          <div className="mobile-user-links">
            <Link to="/login" className="mobile-user-link" onClick={onClose}>
              <FaSignInAlt />
              <span>Login</span>
            </Link>
            <Link to="/register" className="mobile-user-link" onClick={onClose}>
              <FaUserPlus />
              <span>Register</span>
            </Link>
          </div>
        </div>

        {/* Mobile Quick Actions */}
        <div className="mobile-quick-actions">
          <Link to="/wishlist" className="mobile-quick-action" onClick={onClose}>
            <FaHeart />
            <span>Wishlist</span>
          </Link>
          <Link to="/orders" className="mobile-quick-action" onClick={onClose}>
            <FaHistory />
            <span>Orders</span>
          </Link>
          <Link to="/cart" className="mobile-quick-action" onClick={onClose}>
            <FaShoppingCart />
            <span>Cart</span>
          </Link>
        </div>

        {/* Mobile Navigation List */}
        <ul className="mobile-nav-list">
          {navigationItems.map((item) => (
            <li key={item.id} className="mobile-nav-item">
              {item.hasDropdown ? (
                <>
                  <button
                    className="mobile-nav-link"
                    onClick={() => toggleMobileSubmenu(item.id)}
                  >
                    {item.label}
                    <FaChevronRight
                      className={`mobile-dropdown-icon ${activeMobileSubmenu === item.id ? 'rotated' : ''}`}
                    />
                  </button>
                  <ul className={`mobile-submenu ${activeMobileSubmenu === item.id ? 'open' : ''}`}>
                    {item.children?.map((category) => (
                      <li key={category.id} className="mobile-submenu-item">
                        <Link to={category.href} className="mobile-submenu-title" onClick={onClose}>
                          {renderCategoryIcon(category.icon)}
                          {category.label}
                        </Link>
                        <ul className="mobile-submenu-children">
                          {category.children?.map((subItem) => (
                            <li key={subItem.id}>
                              <Link to={subItem.href} onClick={onClose}>{subItem.label}</Link>
                            </li>
                          ))}
                        </ul>
                        <Link to={category.href} className="mobile-view-all" onClick={onClose}>
                          View All
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link to={item.href} className="mobile-nav-link" onClick={onClose}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navigation;

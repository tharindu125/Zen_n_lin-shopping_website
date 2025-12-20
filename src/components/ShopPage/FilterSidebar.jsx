import { useState } from 'react';
import { FaStar, FaChevronDown, FaChevronUp, FaTimes } from 'react-icons/fa';

const FilterSidebar = ({
  categories,
  selectedCategories,
  onCategoryChange,
  priceRange,
  onPriceChange,
  selectedRating,
  onRatingChange,
  onClearFilters,
  isMobileOpen,
  onMobileClose,
}) => {
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    rating: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const ratings = [5, 4, 3, 2, 1];

  const renderStars = (count) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        className={i < count ? 'star filled' : 'star empty'}
        size={14}
      />
    ));
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    priceRange.min > 0 ||
    priceRange.max < 500 ||
    selectedRating > 0;

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`filter-overlay ${isMobileOpen ? 'active' : ''}`}
        onClick={onMobileClose}
      />

      {/* Sidebar */}
      <aside className={`filter-sidebar ${isMobileOpen ? 'open' : ''}`}>
        {/* Mobile Header */}
        <div className="filter-mobile-header">
          <h3 className="filter-title">Filters</h3>
          {isMobileOpen && (
            <button
              className="filter-close-btn"
              onClick={onMobileClose}
              aria-label="Close filters"
            >
              <FaTimes size={20} />
            </button>
          )}
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            className="clear-filters-btn"
            onClick={onClearFilters}
            aria-label="Clear all filters"
          >
            Clear All Filters
          </button>
        )}

        {/* Categories Filter */}
        <div className="filter-section Categories-filter">
          <button
            className="filter-section-header"
            onClick={() => toggleSection('categories')}
            aria-expanded={expandedSections.categories}
          >
            <span className="filter-section-title">Categories</span>
            {expandedSections.categories ?
              <FaChevronUp size={14} /> :
              <FaChevronDown size={14} />
            }
          </button>
          {expandedSections.categories && (
            <div className="filter-section-content">
              {categories.map((category) => (
                <div key={category.id} className="filter-option">
                  <input
                    id={`category-${category.id}`}
                    type="checkbox"
                    checked={selectedCategories.includes(category.id)}
                    onChange={() => onCategoryChange(category.id)}
                    className="visually-hidden margin-right-5"
                  />
                  <label
                    htmlFor={`category-${category.id}`}
                    className="filter-label"
                  >
                    <span className="custom-checkbox"></span>
                    <span className="label-text">{category.name}</span>
                    <span className="item-count">({category.count})</span>
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Price Range Filter */}
        <div className="filter-section">
          <button
            className="filter-section-header"
            onClick={() => toggleSection('price')}
            aria-expanded={expandedSections.price}
          >
            <span className="filter-section-title">Price Range</span>
            {expandedSections.price ?
              <FaChevronUp size={14} /> :
              <FaChevronDown size={14} />
            }
          </button>
          {expandedSections.price && (
            <div className="filter-section-content">
              <div className="price-display">
                ${priceRange.min.toFixed(2)} - ${priceRange.max.toFixed(2)}
              </div>
              <div className="price-slider">
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange.max}
                  onChange={(e) =>
                    onPriceChange({
                      ...priceRange,
                      max: Math.max(priceRange.min, Number(e.target.value))
                    })
                  }
                  className="slider"
                  aria-label="Maximum price"
                />
              </div>
              <div className="price-inputs">
                <div className="price-input-group">
                  <label htmlFor="min-price" className='margin-right-10'>Min ($)</label>
                  <input
                    id="min-price"
                    type="number"
                    value={priceRange.min}
                    onChange={(e) => {
                      const minVal = Math.min(Math.max(0, Number(e.target.value)), priceRange.max);
                      onPriceChange({ ...priceRange, min: minVal });
                    }}
                    min="0"
                    max={priceRange.max}
                  />
                </div>
                <div className="price-input-group">
                  <label htmlFor="max-price" className='margin-right-5'>Max ($)</label>
                  <input
                    id="max-price"
                    type="number"
                    value={priceRange.max}
                    onChange={(e) => {
                      const maxVal = Math.min(Math.max(priceRange.min, Number(e.target.value)), 500);
                      onPriceChange({ ...priceRange, max: maxVal });
                    }}
                    min={priceRange.min}
                    max="500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Rating Filter */}
        <div className="filter-section">
          <button
            className="filter-section-header"
            onClick={() => toggleSection('rating')}
            aria-expanded={expandedSections.rating}
          >
            <span className="filter-section-title">Rating</span>
            {expandedSections.rating ?
              <FaChevronUp size={14} /> :
              <FaChevronDown size={14} />
            }
          </button>
          {expandedSections.rating && (
            <div className="filter-section-content">
              {ratings.map((rating) => (
                <div key={rating} className="filter-option">
                  <input
                    id={`rating-${rating}`}
                    type="radio"
                    name="rating"
                    checked={selectedRating === rating}
                    onChange={() => onRatingChange(rating)}
                    className="visually-hidden"
                  />
                  <label
                    htmlFor={`rating-${rating}`}
                    className="filter-label"
                  >
                    <span className="custom-radio"></span>
                    <span className="stars">
                      {renderStars(rating)}
                      <span className="rating-label">& Up</span>
                    </span>
                  </label>
                </div>
              ))}
              <div className="filter-option">
                <input
                  id="rating-all"
                  type="radio"
                  name="rating"
                  checked={selectedRating === 0}
                  onChange={() => onRatingChange(0)}
                  className="visually-hidden"
                />
                <label
                  htmlFor="rating-all"
                  className="filter-label"
                >
                  <span className="custom-radio"></span>
                  <span className="rating-label">All Ratings</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Apply Button */}
        <div className="filter-mobile-footer">
          <button
            className="apply-filters-btn"
            onClick={onMobileClose}
            aria-label="Apply filters"
          >
            Apply Filters
          </button>
        </div>
      </aside>
    </>
  );
};

export default FilterSidebar;

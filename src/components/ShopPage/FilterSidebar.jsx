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
      <FaStar key={i} className={i < count ? 'star filled' : 'star empty'} />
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
          <h3>Filters</h3>
          <button className="filter-close-btn" onClick={onMobileClose}>
            <FaTimes />
          </button>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={onClearFilters}>
            Clear All Filters
          </button>
        )}

        {/* Categories Filter */}
        <div className="filter-section">
          <button
            className="filter-section-header"
            onClick={() => toggleSection('categories')}
          >
            <span>Categories</span>
            {expandedSections.categories ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {expandedSections.categories && (
            <div className="filter-section-content">
              {categories.map((category) => (
                <label key={category.id} className="filter-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category.id)}
                    onChange={() => onCategoryChange(category.id)}
                  />
                  <span className="checkmark"></span>
                  <span className="label-text">{category.name}</span>
                  <span className="count">({category.count})</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Price Range Filter */}
        <div className="filter-section">
          <button
            className="filter-section-header"
            onClick={() => toggleSection('price')}
          >
            <span>Price Range</span>
            {expandedSections.price ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {expandedSections.price && (
            <div className="filter-section-content">
              <div className="price-inputs">
                <div className="price-input-group">
                  <label>Min</label>
                  <input
                    type="number"
                    value={priceRange.min}
                    onChange={(e) =>
                      onPriceChange({ ...priceRange, min: Number(e.target.value) })
                    }
                    min="0"
                    max={priceRange.max}
                  />
                </div>
                <span className="price-separator">-</span>
                <div className="price-input-group">
                  <label>Max</label>
                  <input
                    type="number"
                    value={priceRange.max}
                    onChange={(e) =>
                      onPriceChange({ ...priceRange, max: Number(e.target.value) })
                    }
                    min={priceRange.min}
                  />
                </div>
              </div>
              <div className="price-slider">
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange.max}
                  onChange={(e) =>
                    onPriceChange({ ...priceRange, max: Number(e.target.value) })
                  }
                  className="slider"
                />
              </div>
            </div>
          )}
        </div>

        {/* Rating Filter */}
        <div className="filter-section">
          <button
            className="filter-section-header"
            onClick={() => toggleSection('rating')}
          >
            <span>Rating</span>
            {expandedSections.rating ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {expandedSections.rating && (
            <div className="filter-section-content">
              {ratings.map((rating) => (
                <label key={rating} className="filter-radio">
                  <input
                    type="radio"
                    name="rating"
                    checked={selectedRating === rating}
                    onChange={() => onRatingChange(rating)}
                  />
                  <span className="radio-mark"></span>
                  <span className="stars">{renderStars(rating)}</span>
                  <span className="rating-label">& Up</span>
                </label>
              ))}
              <label className="filter-radio">
                <input
                  type="radio"
                  name="rating"
                  checked={selectedRating === 0}
                  onChange={() => onRatingChange(0)}
                />
                <span className="radio-mark"></span>
                <span className="rating-label">All Ratings</span>
              </label>
            </div>
          )}
        </div>

        {/* Mobile Apply Button */}
        <div className="filter-mobile-footer">
          <button className="apply-filters-btn" onClick={onMobileClose}>
            Apply Filters
          </button>
        </div>
      </aside>
    </>
  );
};

export default FilterSidebar;

import { FaTh, FaList, FaFilter } from 'react-icons/fa';
import { ProductCard } from '../Common';

const ProductGrid = ({
  products,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  totalProducts,
  onFilterToggle,
}) => {
  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
  ];

  return (
    <div className="product-grid-container">
      {/* Toolbar */}
      <div className="grid-toolbar">
        <div className="toolbar-left">
          <div className="controls-left">
            <button className="mobile-filter-btn" onClick={onFilterToggle}>
              <FaFilter /> Filters
            </button>
          </div>
          <span className="products-count">
            Showing <strong>{products.length}</strong> of{' '}
            <strong>{totalProducts}</strong> products
          </span>
        </div>

        <div className="toolbar-right">
          <div className="sort-wrapper">
            <label>Sort By:</label>
            <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="view-toggle">
            <button
              className={`view-btn active ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => onViewModeChange('grid')}
              aria-label="Grid view"
            >
              <FaTh />
            </button>
            {/* <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
            >
              <FaList />
            </button> */}
          </div>
        </div>
      </div>

      {/* Products Grid/List */}
      {products.length > 0 ? (
        <div className={`products-grid ${viewMode}`}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="no-products">
          <h3>No products found</h3>
          <p>Try adjusting your filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;

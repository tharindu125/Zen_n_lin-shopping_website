import { useState } from 'react';
import { ProductCard } from '../Common';
import { products } from '../../data/products';

const TrendingProducts = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'new', label: 'New Arrivals' },
    { id: 'bestseller', label: 'Best Sellers' },
    { id: 'sale', label: 'On Sale' },
  ];

  const getFilteredProducts = () => {
    switch (activeTab) {
      case 'new':
        return products.filter((p) => p.isNew);
      case 'bestseller':
        return products.filter((p) => p.isBestSeller);
      case 'sale':
        return products.filter((p) => p.badge === 'Sale');
      default:
        return products;
    }
  };

  const filteredProducts = getFilteredProducts().slice(0, 8);

  return (
    <section className="trending-products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Trending Products</h2>
          <p className="section-subtitle">Discover what's popular right now</p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`filter-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="view-all-container">
          <a href="/shop" className="btn btn-primary">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;

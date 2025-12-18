import { FaArrowRight } from 'react-icons/fa';
import { featuredCategories } from '../../data/products';

const FeaturedCategories = () => {
  return (
    <section className="featured-categories">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Explore our wide range of products</p>
        </div>

        <div className="categories-grid">
          {featuredCategories.map((category) => (
            <a key={category.id} href={category.link} className="category-card">
              <div className="category-image">
                <img src={category.image} alt={category.name} loading="lazy" />
                <div className="category-overlay"></div>
              </div>
              <div className="category-content">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description}</p>
                <span className="category-count">{category.itemCount}+ Products</span>
                <span className="category-link">
                  Shop Now <FaArrowRight />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;

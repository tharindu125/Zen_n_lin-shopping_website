import { ProductCard } from '../Common';
import { FaArrowRight } from 'react-icons/fa';

const CategorySection = ({ title, subtitle, products, link, bgColor = 'white' }) => {
  return (
    <section className={`category-section ${bgColor === 'cream' ? 'bg-cream' : ''}`}>
      <div className="container">
        <div className="section-header with-link">
          <div>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>
          <a href={link} className="section-link">
            View All <FaArrowRight />
          </a>
        </div>

        <div className="products-grid four-cols">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;

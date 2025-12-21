import HeroCarousel from './HeroCarousel';
import FeaturedCategories from './FeaturedCategories';
import TrendingProducts from './TrendingProducts';
import CategorySection from './CategorySection';
import PromotionalBanner from './PromotionalBanner';
import Testimonials from './Testimonials';
import Newsletter from './Newsletter';
import { products } from '../../data/products';
import './Homepage.css';
import Footer from '../Footer/Footer';
import FloatingButtons from '../Footer/FloatingButtons';

const Homepage = () => {
  // Filter products by category
  const clothingProducts = products.filter((p) => p.category === 'clothing');
  const fancyProducts = products.filter((p) => p.category === 'fancy-items');
  const stationeryProducts = products.filter((p) => p.category === 'stationery');
  const machineryProducts = products.filter((p) => p.category === 'machinery');

  return (
    <main className="homepage">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Featured Categories */}
      <FeaturedCategories />

      {/* Trending Products */}
      <TrendingProducts />

      {/* Clothing Section */}
      <CategorySection
        title="Fashion Collection"
        subtitle="Latest trends in men's and women's clothing"
        products={clothingProducts}
        link="/categories/clothing"
      />

      {/* Promotional Banner */}
      <PromotionalBanner />

      {/* Fancy Items Section */}
      <CategorySection
        title="Jewelry & Accessories"
        subtitle="Elegant pieces for every occasion"
        products={fancyProducts}
        link="/categories/fancy-items"
      />

      {/* Stationery Section */}
      <CategorySection
        title="Stationery & Art Supplies"
        subtitle="Premium quality for work and creativity"
        products={stationeryProducts}
        link="/categories/stationery"
        bgColor="cream"
      />

      {/* Machinery Section */}
      <CategorySection
        title="Tools & Equipment"
        subtitle="Professional grade machinery and tools"
        products={machineryProducts}
        link="/categories/machinery"
      />

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer />

      {/* Floating Buttons */}
      <FloatingButtons />
    </main>
  );
};

export default Homepage;

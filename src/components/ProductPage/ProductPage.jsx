import { useParams } from 'react-router-dom';
import { Breadcrumb } from '../Common';
import ProductImageGallery from './ProductImageGallery';
import ProductInfo from './ProductInfo';
import ProductTabs from './ProductTabs';
import RelatedProducts from './RelatedProducts';
import { products } from '../../data/products';
import {
  getProductDetails,
  getProductReviews,
  categoryNames,
  subcategoryNames,
} from '../../data/productDetails';
import './ProductPage.css';

const ProductPage = () => {
  const { id } = useParams();
  const productId = parseInt(id);

  // Find the product
  const product = products.find((p) => p.id === productId);

  // If product not found
  if (!product) {
    return (
      <div className="product-not-found">
        <div className="container">
          <h1>Product Not Found</h1>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <a href="/shop" className="btn btn-primary">
            Continue Shopping
          </a>
        </div>
      </div>
    );
  }

  // Get extended details and reviews
  const details = getProductDetails(productId);
  const reviews = getProductReviews(productId);

  // Get related products (same category)
  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== productId
  );

  // Build breadcrumb items
  const breadcrumbItems = [
    {
      label: categoryNames[product.category] || product.category,
      href: `/categories/${product.category}`,
    },
    {
      label: subcategoryNames[product.subcategory] || product.subcategory,
      href: `/categories/${product.category}/${product.subcategory}`,
    },
    {
      label: product.name,
      href: null,
    },
  ];

  // Use product images or fallback to main image
  const productImages = details.images?.length > 0
    ? details.images
    : [product.image];

  return (
    <main className="product-page">
      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Product Details Section */}
      <section className="product-details-section">
        <div className="container">
          <div className="product-details-grid">
            {/* Left: Image Gallery */}
            <div className="product-gallery-col">
              <ProductImageGallery
                images={productImages}
                productName={product.name}
              />
            </div>

            {/* Right: Product Info */}
            <div className="product-info-col">
              <ProductInfo product={product} details={details} />
            </div>
          </div>
        </div>
      </section>

      {/* Product Tabs Section */}
      <section className="product-tabs-section">
        <div className="container">
          <ProductTabs details={details} reviews={reviews} />
        </div>
      </section>

      {/* Related Products */}
      <RelatedProducts products={relatedProducts} currentProductId={productId} />
    </main>
  );
};

export default ProductPage;

import { ProductCard } from '../Common';

const RelatedProducts = ({ products, currentProductId }) => {
  // Filter out the current product and limit to 4 items
  const relatedProducts = products
    .filter((p) => p.id !== currentProductId)
    .slice(0, 4);

  if (relatedProducts.length === 0) return null;

  return (
    <section className="related-products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Related Products</h2>
          <p className="section-subtitle">You might also like these</p>
        </div>

        <div className="products-grid four-cols">
          {relatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;

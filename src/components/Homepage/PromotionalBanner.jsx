const PromotionalBanner = () => {
  return (
    <section className="promotional-banner">
      <div className="promo-container">
        <div className="promo-content">
          <span className="promo-tag">Limited Time Offer</span>
          <h2 className="promo-title">Get Up To 50% Off</h2>
          <p className="promo-description">
            Shop our exclusive collection and enjoy massive discounts on selected items.
            Don't miss out on these amazing deals!
          </p>
          <div className="promo-buttons">
            <a href="/shop?sale=true" className="btn btn-primary">
              Shop Now
            </a>
            <a href="/categories" className="btn btn-secondary">
              Browse Categories
            </a>
          </div>
        </div>
        <div className="promo-image">
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600"
            alt="Special Promotion"
          />
        </div>
      </div>
    </section>
  );
};

export default PromotionalBanner;

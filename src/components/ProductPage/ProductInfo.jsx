import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaStar,
  FaHeart,
  FaExchangeAlt,
  FaShoppingCart,
  FaCheck,
  FaTruck,
  FaShieldAlt,
  FaUndo,
} from 'react-icons/fa';
import { useCart } from '../../context';

const ProductInfo = ({ product, details }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(details.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(details.colors?.[0] || null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const {
    name,
    price,
    originalPrice,
    rating,
    reviews,
    badge,
  } = product;

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<FaStar key={i} className="star filled" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<FaStar key={i} className="star half" />);
      } else {
        stars.push(<FaStar key={i} className="star empty" />);
      }
    }
    return stars;
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= details.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor?.name, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor?.name, selectedSize);
    navigate('/cart');
  };

  return (
    <div className="product-info">
      {/* Product Title */}
      <h1 className="product-title">{name}</h1>

      {/* Rating & Reviews */}
      <div className="product-rating-section">
        <div className="stars">{renderStars(rating)}</div>
        <span className="rating-value">{rating}</span>
        <a href="#reviews" className="reviews-link">
          ({reviews} reviews)
        </a>
        {badge && <span className={`product-badge ${badge.toLowerCase()}`}>{badge}</span>}
      </div>

      {/* Price */}
      <div className="product-price-section">
        <span className="current-price">${price.toFixed(2)}</span>
        {originalPrice && (
          <>
            <span className="original-price">${originalPrice.toFixed(2)}</span>
            <span className="discount-badge">{discount}% OFF</span>
          </>
        )}
      </div>

      {/* Short Description */}
      <p className="product-short-desc">
        {details.description?.split('\n')[0]}
      </p>

      {/* Color Selection */}
      {details.colors && details.colors.length > 1 && (
        <div className="product-option">
          <label className="option-label">
            Color: <span>{selectedColor?.name}</span>
          </label>
          <div className="color-options">
            {details.colors.map((color) => (
              <button
                key={color.name}
                className={`color-option ${selectedColor?.name === color.name ? 'active' : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => setSelectedColor(color)}
                aria-label={color.name}
                title={color.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Size Selection */}
      {details.sizes && details.sizes.length > 0 && (
        <div className="product-option">
          <label className="option-label">
            Size: <span>{selectedSize}</span>
          </label>
          <div className="size-options">
            {details.sizes.map((size) => (
              <button
                key={size}
                className={`size-option ${selectedSize === size ? 'active' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity & Add to Cart */}
      <div className="product-actions">
        <div className="quantity-selector">
          <button
            className="qty-btn"
            onClick={() => handleQuantityChange(-1)}
            disabled={quantity <= 1}
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1;
              if (val >= 1 && val <= details.stock) setQuantity(val);
            }}
            min="1"
            max={details.stock}
          />
          <button
            className="qty-btn"
            onClick={() => handleQuantityChange(1)}
            disabled={quantity >= details.stock}
          >
            +
          </button>
        </div>

        <button
          className={`add-to-cart-btn ${addedToCart ? 'added' : ''}`}
          onClick={handleAddToCart}
          disabled={addedToCart}
        >
          {addedToCart ? (
            <>
              <FaCheck />
              <span>Added!</span>
            </>
          ) : (
            <>
              <FaShoppingCart />
              <span>Add to Cart</span>
            </>
          )}
        </button>

        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => setIsWishlisted(!isWishlisted)}
          aria-label="Add to wishlist"
        >
          <FaHeart />
        </button>

        <button className="compare-btn" aria-label="Compare">
          <FaExchangeAlt />
        </button>
      </div>

      {/* Buy Now Button */}
      <button className="buy-now-btn" onClick={handleBuyNow}>
        Buy Now
      </button>

      {/* Stock Status */}
      <div className="stock-status">
        {details.stock > 0 ? (
          <span className="in-stock">
            <FaCheck /> In Stock ({details.stock} available)
          </span>
        ) : (
          <span className="out-of-stock">Out of Stock</span>
        )}
      </div>

      {/* Product Meta */}
      <div className="product-meta">
        <p><strong>SKU:</strong> {details.sku}</p>
      </div>

      {/* Delivery Info */}
      <div className="delivery-info">
        <div className="delivery-item">
          <FaTruck className="delivery-icon" />
          <div>
            <strong>Free Shipping</strong>
            <span>On orders over $50</span>
          </div>
        </div>
        <div className="delivery-item">
          <FaShieldAlt className="delivery-icon" />
          <div>
            <strong>Secure Payment</strong>
            <span>100% secure checkout</span>
          </div>
        </div>
        <div className="delivery-item">
          <FaUndo className="delivery-icon" />
          <div>
            <strong>Easy Returns</strong>
            <span>30-day return policy</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;

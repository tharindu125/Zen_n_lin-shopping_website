import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaHeart, FaExchangeAlt, FaShoppingCart, FaEye, FaCheck } from 'react-icons/fa';
import { useCart } from '../../context';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();

  const {
    name,
    price,
    originalPrice,
    image,
    rating,
    reviews,
    badge,
    isNew,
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

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
  };

  const handleCompare = (e) => {
    e.preventDefault();
    console.log('Added to compare:', name);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    console.log('Quick view:', name);
  };

  return (
    <div
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="product-card-image">
        <Link to={`/product/${product.id}`}>
          <img src={image} alt={name} loading="lazy" />
        </Link>

        {/* Badges */}
        <div className="product-badges">
          {isNew && <span className="badge new">New</span>}
          {badge === 'Sale' && discount > 0 && (
            <span className="badge sale">-{discount}%</span>
          )}
        </div>

        {/* Quick Actions */}
        <div className={`product-quick-actions ${isHovered ? 'visible' : ''}`}>
          <button
            className={`quick-action-btn ${isWishlisted ? 'active' : ''}`}
            onClick={handleWishlist}
            aria-label="Add to wishlist"
          >
            <FaHeart />
          </button>
          <button
            className="quick-action-btn"
            onClick={handleCompare}
            aria-label="Compare"
          >
            <FaExchangeAlt />
          </button>
          <button
            className="quick-action-btn"
            onClick={handleQuickView}
            aria-label="Quick view"
          >
            <FaEye />
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          className={`add-to-cart-btn ${isHovered ? 'visible' : ''} ${addedToCart ? 'added' : ''}`}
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
      </div>

      {/* Product Info */}
      <div className="product-card-info">
        <Link to={`/product/${product.id}`} className="product-name">
          {name}
        </Link>

        <div className="product-rating">
          <div className="stars">{renderStars(rating)}</div>
          <span className="rating-text">
            ({rating}) {reviews} reviews
          </span>
        </div>

        <div className="product-price">
          <span className="current-price">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="original-price">${originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

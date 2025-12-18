import { Link } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../../context';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const {
    cartId,
    id,
    name,
    image,
    price,
    originalPrice,
    quantity,
    selectedColor,
    selectedSize,
  } = item;

  const itemTotal = price * quantity;

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 99) {
      updateQuantity(cartId, newQuantity);
    }
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 1 && value <= 99) {
      updateQuantity(cartId, value);
    }
  };

  return (
    <div className="cart-item">
      {/* Product Info */}
      <div className="cart-item-product">
        <Link to={`/product/${id}`} className="cart-item-image">
          <img src={image} alt={name} />
        </Link>
        <div className="cart-item-details">
          <Link to={`/product/${id}`} className="cart-item-name">
            {name}
          </Link>
          {(selectedColor || selectedSize) && (
            <div className="cart-item-options">
              {selectedColor && (
                <span className="cart-item-option">
                  Color: <strong>{selectedColor}</strong>
                </span>
              )}
              {selectedSize && (
                <span className="cart-item-option">
                  Size: <strong>{selectedSize}</strong>
                </span>
              )}
            </div>
          )}
          {/* Mobile Price */}
          <div className="cart-item-mobile-price">
            <span className="current-price">${price.toFixed(2)}</span>
            {originalPrice && (
              <span className="original-price">${originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="cart-item-price">
        <span className="current-price">${price.toFixed(2)}</span>
        {originalPrice && (
          <span className="original-price">${originalPrice.toFixed(2)}</span>
        )}
      </div>

      {/* Quantity */}
      <div className="cart-item-quantity">
        <div className="quantity-control">
          <button
            className="quantity-btn"
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
          >
            <FaMinus />
          </button>
          <input
            type="number"
            className="quantity-input"
            value={quantity}
            onChange={handleInputChange}
            min="1"
            max="99"
            aria-label="Quantity"
          />
          <button
            className="quantity-btn"
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= 99}
            aria-label="Increase quantity"
          >
            <FaPlus />
          </button>
        </div>
      </div>

      {/* Total */}
      <div className="cart-item-total">
        <span>${itemTotal.toFixed(2)}</span>
      </div>

      {/* Remove Button */}
      <div className="cart-item-actions">
        <button
          className="remove-btn"
          onClick={() => removeFromCart(cartId)}
          aria-label="Remove item"
        >
          <FaTrash />
        </button>
      </div>

      {/* Mobile Total & Remove */}
      <div className="cart-item-mobile-footer">
        <div className="mobile-total">
          Total: <strong>${itemTotal.toFixed(2)}</strong>
        </div>
        <button
          className="mobile-remove-btn"
          onClick={() => removeFromCart(cartId)}
        >
          <FaTrash />
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;

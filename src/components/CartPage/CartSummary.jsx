import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTag, FaShippingFast, FaLock, FaUndo } from 'react-icons/fa';
import { useCart } from '../../context';

const CartSummary = () => {
  const { getCartTotal, getCartCount } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = getCartTotal();
  const itemCount = getCartCount();

  // Free shipping threshold
  const FREE_SHIPPING_THRESHOLD = 50;
  const SHIPPING_COST = 9.99;

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const shippingProgress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  // Tax calculation (example: 8% tax)
  const TAX_RATE = 0.08;
  const tax = (subtotal - discount) * TAX_RATE;

  const total = subtotal - discount + shippingCost + tax;

  const handleApplyCoupon = () => {
    setCouponError('');

    if (!couponCode.trim()) {
      setCouponError('Please enter a coupon code');
      return;
    }

    // Example coupon codes
    const validCoupons = {
      'SAVE10': 0.10,
      'SAVE20': 0.20,
      'WELCOME15': 0.15,
    };

    const couponKey = couponCode.toUpperCase();
    if (validCoupons[couponKey]) {
      const discountAmount = subtotal * validCoupons[couponKey];
      setDiscount(discountAmount);
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code');
      setCouponApplied(false);
      setDiscount(0);
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode('');
    setCouponApplied(false);
    setDiscount(0);
  };

  return (
    <div className="cart-summary">
      <h2 className="summary-title">Order Summary</h2>

      {/* Free Shipping Progress */}
      {subtotal < FREE_SHIPPING_THRESHOLD && (
        <div className="free-shipping-progress">
          <div className="progress-text">
            <FaShippingFast />
            <span>
              Add <strong>${amountToFreeShipping.toFixed(2)}</strong> more for FREE shipping!
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>
      )}

      {subtotal >= FREE_SHIPPING_THRESHOLD && (
        <div className="free-shipping-achieved">
          <FaShippingFast />
          <span>You've qualified for FREE shipping!</span>
        </div>
      )}

      {/* Coupon Code */}
      <div className="coupon-section">
        <label className="coupon-label">
          <FaTag />
          Have a coupon?
        </label>
        {!couponApplied ? (
          <div className="coupon-input-wrapper">
            <input
              type="text"
              className="coupon-input"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <button className="apply-coupon-btn" onClick={handleApplyCoupon}>
              Apply
            </button>
          </div>
        ) : (
          <div className="coupon-applied">
            <span className="coupon-code-applied">{couponCode.toUpperCase()}</span>
            <span className="coupon-discount">-${discount.toFixed(2)}</span>
            <button className="remove-coupon-btn" onClick={handleRemoveCoupon}>
              Remove
            </button>
          </div>
        )}
        {couponError && <p className="coupon-error">{couponError}</p>}
      </div>

      {/* Summary Details */}
      <div className="summary-details">
        <div className="summary-row">
          <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        {discount > 0 && (
          <div className="summary-row discount">
            <span>Discount</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
        )}

        <div className="summary-row">
          <span>Shipping</span>
          <span className={shippingCost === 0 ? 'free' : ''}>
            {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
          </span>
        </div>

        <div className="summary-row">
          <span>Estimated Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div className="summary-row total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <Link to="/checkout" className="checkout-btn">
        Proceed to Checkout
      </Link>

      {/* Trust Badges */}
      <div className="trust-badges">
        <div className="trust-badge">
          <FaLock />
          <span>Secure Checkout</span>
        </div>
        <div className="trust-badge">
          <FaUndo />
          <span>30-Day Returns</span>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="payment-methods">
        <span className="payment-label">We Accept:</span>
        <div className="payment-icons">
          <span className="payment-icon visa">Visa</span>
          <span className="payment-icon mastercard">MC</span>
          <span className="payment-icon amex">Amex</span>
          <span className="payment-icon paypal">PayPal</span>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;

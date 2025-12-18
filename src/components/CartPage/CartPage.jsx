import { Link } from 'react-router-dom';
import { FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { Breadcrumb } from '../Common';
import { useCart } from '../../context';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import './CartPage.css';

const CartPage = () => {
  const { items, clearCart } = useCart();

  const breadcrumbItems = [{ label: 'Shopping Cart', href: null }];

  if (items.length === 0) {
    return (
      <main className="cart-page">
        <Breadcrumb items={breadcrumbItems} />
        <div className="cart-empty">
          <div className="cart-empty-content">
            <FaShoppingCart className="cart-empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/shop" className="continue-shopping-btn">
              <FaArrowLeft />
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <Breadcrumb items={breadcrumbItems} />

      <section className="cart-section">
        <div className="container">
          <div className="cart-header">
            <h1 className="cart-title">Shopping Cart</h1>
            <p className="cart-count">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
          </div>

          <div className="cart-layout">
            {/* Cart Items */}
            <div className="cart-items-container">
              <div className="cart-items-header">
                <span className="header-product">Product</span>
                <span className="header-price">Price</span>
                <span className="header-quantity">Quantity</span>
                <span className="header-total">Total</span>
                <span className="header-actions"></span>
              </div>

              <div className="cart-items-list">
                {items.map((item) => (
                  <CartItem key={item.cartId} item={item} />
                ))}
              </div>

              <div className="cart-actions">
                <Link to="/shop" className="continue-shopping">
                  <FaArrowLeft />
                  Continue Shopping
                </Link>
                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Cart Summary */}
            <CartSummary />
          </div>
        </div>
      </section>
    </main>
  );
};

export default CartPage;

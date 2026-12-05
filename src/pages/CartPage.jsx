import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";
import { useStoreContext } from "../context/StoreContext";

function CartPage() {
  const items = useCartStore((state) => state.items);
  const increaseQty = useCartStore((state) => state.increaseQty);
  const decreaseQty = useCartStore((state) => state.decreaseQty);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const { formatPrice } = useStoreContext();

  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <main className="page center-box">
        <h2>Your cart is empty</h2>
        <p>Add some products from the store to get started.</p>
        <Link to="/" className="btn btn--primary">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-header-row">
        <h1>Shopping Cart</h1>
        <button className="btn btn--ghost" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-item__info">
                <h3>{item.title}</h3>
                <p>{formatPrice(item.price)} each</p>
              </div>
              <div className="qty-box">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>
              <strong className="cart-item__total">
                {formatPrice(item.price * item.quantity)}
              </strong>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <aside className="summary-card">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotalUsd)}</strong>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-row summary-row--total">
            <span>Total</span>
            <strong>{formatPrice(subtotalUsd)}</strong>
          </div>
          <Link to="/checkout" className="btn btn--primary full-w">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default CartPage;
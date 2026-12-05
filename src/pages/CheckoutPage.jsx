import { useState } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";
import { useStoreContext } from "../context/StoreContext";

function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const { formatPrice, showToast } = useStoreContext();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    city: "",
    address: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalUsd = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    clearCart();
    setOrderPlaced(true);
    showToast("Order placed successfully!");
  };

  if (orderPlaced) {
    return (
      <main className="page center-box">
        <h2>Thank You for Your Order!</h2>
        <p>
          We have received your order details, {form.fullName || "valued customer"}.
        </p>
        <Link to="/" className="btn btn--primary">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Checkout</h1>

      {items.length === 0 ? (
        <div className="center-box">
          <p>No items in your cart to checkout.</p>
          <Link to="/" className="btn btn--primary">
            Go to Shop
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Huriya Noor"
              />
            </label>

            <label>
              Email
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="huriyan73@gmail.com"
              />
            </label>

            <label>
              City
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Sadiqabad"
              />
            </label>

            <label>
              Shipping Address
              <textarea
                rows="3"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Street, area, house details..."
              />
            </label>

            <button type="submit" className="btn btn--primary full-w">
              Place Order ({formatPrice(totalUsd)})
            </button>
          </form>

          <aside className="summary-card">
            <h2>Items ({items.length})</h2>
            {items.map((item) => (
              <div key={item.id} className="summary-row">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </div>
            ))}
            <div className="summary-row summary-row--total">
              <span>Total</span>
              <strong>{formatPrice(totalUsd)}</strong>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

export default CheckoutPage;
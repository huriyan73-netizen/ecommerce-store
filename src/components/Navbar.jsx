import { Link, NavLink } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";
import { useStoreContext } from "../context/StoreContext";

function Navbar() {
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const { currency, setCurrency } = useStoreContext();

  return (
    <header className="nav">
      <Link to="/" className="nav__brand">
        ATE<span>LIER</span>
      </Link>

      <nav className="nav__links">
        <NavLink to="/" end>
          Shop
        </NavLink>
        <NavLink to="/cart">Cart ({totalItems})</NavLink>
        <NavLink to="/checkout">Checkout</NavLink>
      </nav>

      <button
        className="currency-btn"
        onClick={() => setCurrency(currency === "USD" ? "PKR" : "USD")}
      >
        {currency}
      </button>
    </header>
  );
}

export default Navbar;
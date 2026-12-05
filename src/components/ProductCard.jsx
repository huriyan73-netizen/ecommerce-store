import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";
import { useStoreContext } from "../context/StoreContext";

function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const { formatPrice, showToast } = useStoreContext();

  const handleAdd = () => {
    addToCart(product, 1);
    showToast(`${product.title} added to cart!`);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__img-wrap">
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="product-card__body">
        <span className="category-tag">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-card__title">
          {product.title}
        </Link>
        <div className="product-card__meta">
          <strong>{formatPrice(product.price)}</strong>
          <span>⭐ {product.rating}</span>
        </div>
        <button className="btn btn--primary full-w" onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

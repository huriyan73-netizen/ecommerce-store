import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { productsData } from "../data/products";
import { useCartStore } from "../store/useCartStore";
import { useStoreContext } from "../context/StoreContext";

function ProductDetailPage() {
  const { id } = useParams();
  const [qty, setQty] = useState(1);

  const addToCart = useCartStore((state) => state.addToCart);
  const { formatPrice, showToast } = useStoreContext();

  const product = productsData.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="page">
        <h2>Product not found</h2>
        <Link to="/" className="btn btn--primary">
          Back to Shop
        </Link>
      </main>
    );
  }

  const handleAdd = () => {
    addToCart(product, qty);
    showToast(`${qty} × ${product.title} added to cart!`);
  };

  return (
    <main className="page">
      <Link to="/" className="back-link">
        ← Back to Shop
      </Link>

      <div className="detail-grid">
        <img src={product.image} alt={product.title} className="detail-img" />

        <div className="detail-info">
          <span className="category-tag">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-meta">
            <strong className="detail-price">{formatPrice(product.price)}</strong>
            <span>⭐ {product.rating} rating</span>
            <span>{product.stock} in stock</span>
          </div>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-actions">
            <div className="qty-box">
              <button onClick={() => setQty((q) => (q > 1 ? q - 1 : 1))}>
                -
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>

            <button className="btn btn--primary" onClick={handleAdd}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailPage;
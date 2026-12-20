
import { Link, useLocation } from "react-router-dom";

export default function ProductCard({ product }) {
  const location = useLocation();

  return (
    <Link
      to={`/product/${product.id}`}
      state={{
        from: `${location.pathname}${location.search}`
      }}
      className="product-card"
    >
      <div className="product-image-wrap">
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
        />
      </div>

      <div className="product-info">
        <h3>{product.title}</h3>

        <div className="product-meta">
          <strong>${product.price}</strong>

          <span className="rating">
            ★★★★★
            <small> ({Number(product.rating).toFixed(1)})</small>
          </span>
        </div>
      </div>
    </Link>
  );
}

import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

import Header from "../components/Header";
import { useProducts } from "../context/ProductsContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { products } = useProducts();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://dummyjson.com/products/${id}`
        );

        const data = response.data;
        setProduct(data);

        const images =
          data.images?.length > 0
            ? data.images
            : [data.thumbnail];

        setSelectedImage(images[0] || "");
      } catch (err) {
        console.error("Product fetch error:", err);
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSearch = (value) => {
    setSearch(value);

    if (value.trim()) {
      navigate(`/?q=${encodeURIComponent(value)}`);
    }
  };

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate("/");
    }
  };

  if (loading) {
    return (
      <>
        <Header
          search={search}
          onSearch={handleSearch}
          onMenuClick={handleBack}
        />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header
          search={search}
          onSearch={handleSearch}
          onMenuClick={handleBack}
        />
        <div className="error-message">
          {error || "Product not found."}
          <button onClick={handleBack}>Back to products</button>
        </div>
      </>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : [product.thumbnail];

  const currentProductIndex = products.findIndex((p) => p.id === product.id);
  const prevProduct = products[currentProductIndex - 1];
  const nextProduct = products[currentProductIndex + 1];

  return (
    <>
      <Header
        search={search}
        onSearch={handleSearch}
        onMenuClick={handleBack}
      />

      <main className="detail-page">
        <div className="detail-container">
          <div className="detail-image-section">
            <button
              className="back-button"
              onClick={handleBack}
              type="button"
              aria-label="Back to products"
            >
              <span aria-hidden="true">←</span>
              <span>Back</span>
            </button>

            <div className="detail-gallery">
              <div className="detail-main-image-box">
                <img
                  src={selectedImage || product.thumbnail}
                  alt={product.title}
                  className="detail-main-image"
                />
              </div>

              <nav className="detail-pagination" aria-label="Product pagination">
                <button
                  type="button"
                  disabled={!prevProduct}
                  onClick={() => navigate(`/product/${prevProduct.id}`, { state: location.state })}
                >
                  ← Previous
                </button>

                {[1, 2, 3, 4, 5].map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={currentProductIndex === page - 1 ? "active" : ""}
                    onClick={() => {
                      const item = products[page - 1];
                      if (item) {
                        navigate(`/product/${item.id}`, { state: location.state });
                      }
                    }}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={!nextProduct}
                  onClick={() => navigate(`/product/${nextProduct.id}`, { state: location.state })}
                >
                  Next →
                </button>
              </nav>
            </div>
          </div>

          <div className="detail-info">
            <h1 className="detail-title">{product.title}</h1>

            <div className="detail-price-row">
              <h2 className="detail-price">${product.price}</h2>
              <div className="detail-rating">
                <span className="rating-stars">★★★★★</span>
                <small>({product.rating})</small>
              </div>
            </div>

            <div className="detail-specifications">
              <div>
                <span>Brand:</span>
                <strong>{product.brand || "N/A"}</strong>
              </div>
              <div>
                <span>Category:</span>
                <strong>{product.category?.replaceAll("-", " ")}</strong>
              </div>
            </div>

            <div className="detail-divider" />

            <h2 className="detail-section-title">Description</h2>
            <p className="detail-description">{product.description}</p>

            <h2 className="detail-section-title reviews-title">Reviews</h2>
            <div className="detail-reviews">
              {(product.reviews?.slice(0, 2).length
                ? product.reviews.slice(0, 2)
                : [
                    { reviewerName: "Emily", rating: 4, comment: "Excellent phone with great camera and battery life. Highly recommended!" },
                    { reviewerName: "John", rating: 4, comment: "Very satisfied with the performance and features. It's a great value for the money." }
                  ]
              ).map((review, index) => (
                <div className="detail-review" key={`${review.reviewerName}-${index}`}>
                  <div className="review-heading">
                    <strong>{review.reviewerName || "Verified buyer"}</strong>
                    <span className="review-stars">
                      {"★".repeat(review.rating || 5)}
                    </span>
                    <small>({review.rating || 5}.0)</small>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

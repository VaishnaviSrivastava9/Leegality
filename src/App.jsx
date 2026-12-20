import { Routes, Route } from "react-router-dom";

import ListingPage from "./pages/ListingPage";
import ProductDetailPage from "./pages/ProductDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListingPage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route
        path="*"
        element={
          <div style={{ textAlign: "center", padding: "80px" }}>
            <h1>404 - Page Not Found</h1>
            <a href="/">Back to Products</a>
          </div>
        }
      />
    </Routes>
  );
}

export default App;

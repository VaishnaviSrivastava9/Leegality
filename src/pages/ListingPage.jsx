import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Header from "../components/Header";
import FilterSidebar from "../components/FilterSidebar";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductsContext";

const PAGE_SIZE = 12;

const readFilters = (params) => ({
  category: params.get("category") || "",
  minPrice: params.get("min") || "",
  maxPrice: params.get("max") || "",
  brands: params.getAll("brand"),
  page: Math.max(1, Number(params.get("page")) || 1),
  search: params.get("q") || "",
});

export default function ListingPage() {
  const { products, categories, brands, error } = useProducts();
  const [params, setParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  const filters = readFilters(params);
  const [search, setSearch] = useState(filters.search);

  useEffect(() => {
    setSearch(filters.search);
  }, [filters.search]);

  const updateFilters = (next) => {
    const query = new URLSearchParams();

    if (next.category) query.set("category", next.category);
    if (next.minPrice !== "") query.set("min", next.minPrice);
    if (next.maxPrice !== "") query.set("max", next.maxPrice);

    next.brands.forEach((brand) => query.append("brand", brand));

    if (next.page > 1) query.set("page", String(next.page));
    if (next.search) query.set("q", next.search);

    setParams(query);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const min = filters.minPrice === "" ? -Infinity : Number(filters.minPrice);
      const max = filters.maxPrice === "" ? Infinity : Number(filters.maxPrice);
      const query = filters.search.trim().toLowerCase();

      return (
        (!filters.category || product.category === filters.category) &&
        (!filters.brands.length || filters.brands.includes(product.brand)) &&
        product.price >= min &&
        product.price <= max &&
        (!query ||
          `${product.title} ${product.brand || ""} ${product.category}`
            .toLowerCase()
            .includes(query))
      );
    });
  }, [
    products,
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    filters.brands,
    filters.search,
  ]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(filters.page, pageCount);
  const pageProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    if (filters.page !== currentPage) {
      updateFilters({ ...filters, page: currentPage });
    }
  }, [currentPage, filters.page]);

  const handleSearch = (value) => {
    setSearch(value);
    updateFilters({ ...filters, search: value, page: 1 });
  };

  const clearFilters = () => {
    setSearch("");
    updateFilters({
      category: "",
      minPrice: "",
      maxPrice: "",
      brands: [],
      page: 1,
      search: "",
    });
  };

  const toggleFilters = () => {
    setIsFilterOpen((previous) => !previous);
  };

  if (error) {
    return (
      <div className="error-message">
        Something went wrong while loading products.
        <p>{String(error.message || error)}</p>
      </div>
    );
  }

  return (
    <>
      <Header
        search={search}
        onSearch={handleSearch}
        onMenuClick={toggleFilters}
      />

      <main className="page-shell">
        <div
          className={`catalog-layout ${
            isFilterOpen ? "filter-open" : "filter-closed"
          }`}
        >
          <aside className={`filter-wrapper ${isFilterOpen ? "open" : "closed"}`}>
            <FilterSidebar
              categories={categories}
              brands={brands}
              filters={filters}
              onChange={updateFilters}
              onClear={clearFilters}
            />
          </aside>

          <section className="results-area">
            <div className="results-toolbar">
              <h2>Products</h2>
            </div>

            {pageProducts.length > 0 ? (
              <div className="product-grid">
                {pageProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="empty-message">
                No products found. Try changing your filters.
              </div>
            )}

            {filteredProducts.length > 0 && (
              <nav className="pagination">
                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    updateFilters({ ...filters, page: currentPage - 1 })
                  }
                >
                  ← Previous
                </button>

                {Array.from({ length: pageCount }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={currentPage === page ? "active" : ""}
                      onClick={() => updateFilters({ ...filters, page })}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  disabled={currentPage === pageCount}
                  onClick={() =>
                    updateFilters({ ...filters, page: currentPage + 1 })
                  }
                >
                  Next →
                </button>
              </nav>
            )}
          </section>
        </div>
      </main>
    </>
  );
}

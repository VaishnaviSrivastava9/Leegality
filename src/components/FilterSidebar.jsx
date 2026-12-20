import { useEffect, useState } from "react";

export default function FilterSidebar({
  categories,
  brands,
  filters,
  onChange,
  onClear
}) {
  const [min, setMin] = useState(filters.minPrice || "");
  const [max, setMax] = useState(filters.maxPrice || "");
  const [categorySearch, setCategorySearch] = useState("");

  useEffect(() => {
    setMin(filters.minPrice || "");
    setMax(filters.maxPrice || "");
  }, [filters.minPrice, filters.maxPrice]);

  const filteredCategories = categories.filter((category) =>
    category.replaceAll("-", " ").toLowerCase().includes(categorySearch.trim().toLowerCase())
  );

  const handleCategory = (category) => {
    onChange({
      ...filters,
      category: filters.category === category ? "" : category,
      page: 1
    });
  };

  const handleBrand = (brand) => {
    const updated = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];

    onChange({
      ...filters,
      brands: updated,
      page: 1
    });
  };

  const handleClear = () => {
    setCategorySearch("");
    onClear();
  };

  return (
    <aside className="filter-panel">

      <input
        className="sidebar-search"
        placeholder="⌕  Search categories..."
        value={categorySearch}
        onChange={(e) => setCategorySearch(e.target.value)}
      />

      <section className="filter-section">
        <h3>Categories</h3>

        {filteredCategories.map((category) => (
          <label className="check-row" key={category}>
            <input
              type="checkbox"
              checked={filters.category === category}
              onChange={() => handleCategory(category)}
            />
            <span>{category.replaceAll("-", " ")}</span>
          </label>
        ))}

        {filteredCategories.length === 0 && (
          <p className="muted">No categories found.</p>
        )}
      </section>

      <section className="filter-section">
        <h3>Price Range</h3>

        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />

          <input
            type="number"
            placeholder="Max"
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </div>

        <button
          className="apply-button"
          onClick={() =>
            onChange({
              ...filters,
              minPrice: min,
              maxPrice: max,
              page: 1
            })
          }
        >
          Apply
        </button>
      </section>

      <section className="filter-section">
        <h3>Brands</h3>

        {brands.map((brand) => (
          <label className="check-row" key={brand}>
            <input
              type="checkbox"
              checked={filters.brands.includes(brand)}
              onChange={() => handleBrand(brand)}
            />
            <span>{brand}</span>
          </label>
        ))}
      </section>

      <button className="clear-filters" onClick={handleClear}>
        Clear filters
      </button>

    </aside>
  );
}

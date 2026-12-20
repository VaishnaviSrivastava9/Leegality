import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getCategories, getProducts } from '../api/products';

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadStoreData() {
      setLoading(true);
      setError('');
      try {
        const [productData, categoryData] = await Promise.all([getProducts(), getCategories()]);
        if (active) {
          setProducts(productData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'Unable to load products. Please check your connection and try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStoreData();
    return () => { active = false; };
  }, []);

  const brands = useMemo(() => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(), [products]);
  const value = useMemo(() => ({ products, categories, brands, loading, error }), [products, categories, brands, loading, error]);
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) throw new Error('useProducts must be used inside ProductsProvider');
  return context;
}

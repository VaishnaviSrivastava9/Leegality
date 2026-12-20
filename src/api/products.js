import axios from 'axios';

const api = axios.create({ baseURL: 'https://dummyjson.com', timeout: 15000 });

export async function getProducts() {
  const { data } = await api.get('/products', { params: { limit: 0 } });
  return data.products ?? [];
}

export async function getCategories() {
  const { data } = await api.get('/products/categories');
  return data.map((category) => typeof category === 'string' ? category : category.slug);
}

export async function getProductById(id) {
  const { data } = await api.get(`/products/${id}`);
  return data;
}

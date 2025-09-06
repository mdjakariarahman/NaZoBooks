import axios from 'axios';

const API = axios.create({ 
  baseURL: 'http://localhost:5000/api' 
});

// Add token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth APIs
export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);
export const getMe = () => API.get('/auth/me');

// Product APIs
export const fetchProducts = (params = {}) => API.get('/products', { params });
export const fetchProduct = (id) => API.get(`/products/${id}`);

// Cart APIs
export const getCart = () => API.get('/cart');
export const addToCart = (cartData) => API.post('/cart', cartData);
export const updateCartItem = (productId, cartData) => API.put(`/cart/${productId}`, cartData);
export const removeFromCart = (productId, cartData) => API.delete(`/cart/${productId}`, { data: cartData });

// Order APIs
export const createOrder = (orderData) => API.post('/orders', orderData);
export const getOrders = () => API.get('/orders');
export const getOrder = (id) => API.get(`/orders/${id}`);

export default API;
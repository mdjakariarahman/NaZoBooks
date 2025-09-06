import API from './api';

export const getOrders = () => {
  return API.get('/orders')
    .then(response => response.data);
};

export const updateOrderStatus = (id, status) => {
  return API.put(`/orders/${id}/status`, { status })
    .then(response => response.data);
};
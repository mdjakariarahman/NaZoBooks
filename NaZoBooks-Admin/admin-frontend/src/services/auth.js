import API from './api';

export const adminLogin = (username, password) => {
  return API.post('/auth/login', { username, password })
    .then(response => response.data);
};

export const getAdminProfile = () => {
  return API.get('/auth/profile')
    .then(response => response.data);
};
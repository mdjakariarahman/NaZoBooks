import API from './api';

export const getBooks = () => {
  return API.get('/books')
    .then(response => response.data);
};

export const getBook = (id) => {
  return API.get(`/books/${id}`)
    .then(response => response.data);
};

export const createBook = (bookData) => {
  return API.post('/books', bookData)
    .then(response => response.data);
};

export const updateBook = (id, bookData) => {
  return API.put(`/books/${id}`, bookData)
    .then(response => response.data);
};

export const deleteBook = (id) => {
  return API.delete(`/books/${id}`)
    .then(response => response.data);
};
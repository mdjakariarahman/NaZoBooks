import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBooks, deleteBook } from '../../services/books';
import BookItem from './BookItem';
import './BookList.css';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const booksData = await getBooks();
      setBooks(booksData);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch books');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id);
        setBooks(books.filter(book => book._id !== id));
      } catch (error) {
        setError('Failed to delete book');
      }
    }
  };

  if (loading) return <div className="loading">Loading books...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="book-list">
      <div className="book-list-header">
        <h2>Book Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/admin/books/new')}
        >
          Add New Book
        </button>
      </div>
      
      <div className="books-container">
        {books.length === 0 ? (
          <p>No books found</p>
        ) : (
          <table className="books-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Author</th>
                <th>Price</th>
                <th>Category</th>
                <th>Format</th>
                <th>In Stock</th>
                <th>Bestseller</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <BookItem 
                  key={book._id} 
                  book={book} 
                  onDelete={handleDelete} 
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default BookList;
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { createBook, updateBook, getBook } from '../../services/books';
import './BookForm.css';

const BookForm = ({ bookId }) => {
  const navigate = useNavigate();
  const isEdit = Boolean(bookId);
  
  const [formData, setFormData] = useState({
    name: '',
    author: '',
    description: '',
    price: '',
    image: '',
    category: '',
    subcategory: '',
    format: 'paperback',
    inStock: true,
    bestseller: false,
    stockCount: 0
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchBook = useCallback(async () => {
    try {
      setLoading(true);
      const book = await getBook(bookId);
      setFormData(book);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch book');
      setLoading(false);
    }
  }, [bookId]);

  useEffect(() => {
    if (isEdit) {
      fetchBook();
    }
  }, [isEdit, fetchBook]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isEdit) {
        await updateBook(bookId, formData);
      } else {
        await createBook(formData);
      }
      navigate('/admin/books');
    } catch (error) {
      setError('Failed to save book');
      setLoading(false);
    }
  };

  if (loading && isEdit) return <div>Loading...</div>;

  return (
    <div className="book-form">
      <h2>{isEdit ? 'Edit Book' : 'Add New Book'}</h2>
      
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Book Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Author</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Price (৳)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
            />
          </div>
          
          <div className="form-group">
            <label>Stock Count</label>
            <input
              type="number"
              name="stockCount"
              value={formData.stockCount}
              onChange={handleChange}
              required
              min="0"
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Subcategory</label>
            <input
              type="text"
              name="subcategory"
              value={formData.subcategory}
              onChange={handleChange}
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Format</label>
            <select
              name="format"
              value={formData.format}
              onChange={handleChange}
            >
              <option value="paperback">Paperback</option>
              <option value="hardcopy">Hardcover</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Image URL</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-checkboxes">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="inStock"
              checked={formData.inStock}
              onChange={handleChange}
            />
            In Stock
          </label>
          
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="bestseller"
              checked={formData.bestseller}
              onChange={handleChange}
            />
            Bestseller
          </label>
        </div>
        
        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={() => navigate('/admin/books')}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : (isEdit ? 'Update Book' : 'Add Book')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookForm;
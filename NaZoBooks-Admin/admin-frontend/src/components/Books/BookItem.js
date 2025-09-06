import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BookItem.css';

const BookItem = ({ book, onDelete }) => {
  const navigate = useNavigate();

  return (
    <tr className="book-item">
      <td>
        <img src={book.image} alt={book.name} className="book-image" />
      </td>
      <td>{book.name}</td>
      <td>{book.author}</td>
      <td>${book.price}</td>
      <td>{book.category}</td>
      <td>{book.format}</td>
      <td>
        <span className={`status ${book.inStock ? 'in-stock' : 'out-of-stock'}`}>
          {book.inStock ? 'Yes' : 'No'}
        </span>
      </td>
      <td>
        <span className={`status ${book.bestseller ? 'bestseller' : ''}`}>
          {book.bestseller ? 'Yes' : 'No'}
        </span>
      </td>
      <td>
        <div className="action-buttons">
          <button 
            onClick={() => navigate(`/admin/books/${book._id}/edit`)} 
            className="btn btn-edit"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(book._id)} 
            className="btn btn-delete"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default BookItem;
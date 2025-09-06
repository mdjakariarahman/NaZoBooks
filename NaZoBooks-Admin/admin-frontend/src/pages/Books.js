import React from 'react';
import BookList from '../components/Books/BookList';
import BookForm from '../components/Books/BookForm';
import { Routes, Route, useParams } from 'react-router-dom';

const BookFormWrapper = () => {
  const { id } = useParams();
  return <BookForm bookId={id} />;
};

const Books = () => {
  return (
    <Routes>
      <Route path="/" element={<BookList />} />
      <Route path="/new" element={<BookForm />} />
      <Route path="/:id/edit" element={<BookFormWrapper />} />
    </Routes>
  );
};

export default Books;
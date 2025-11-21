import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    axios.get(`http://localhost:5191/api/Books/${id}`)
      .then(res => {
        setBook(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);


  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ?`)) {
      axios.delete(`http://localhost:5191/api/Books/${id}`)
        .then(() => {
          alert("Book deleted successfully");
          navigate("/");
        })
        .catch(err => {
          alert("Failed to delete book");
          console.error(err);
        });
    }
  };

  const handleBack = () => navigate("/");

  if (loading) return <p>Loading...</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <div className="delete">
      <h2>Delete Book</h2>
      <p><strong>ID:</strong> {book.id}</p>
      <p><strong>Name:</strong> {book.name}</p>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Price:</strong> {book.price}</p>
      <p><strong>Quantity:</strong> {book.quantity}</p>

      <div className="btns1">
        <button onClick={handleDelete}>Delete</button>
        <button onClick={handleBack}>Back to Books</button>
      </div>
    </div>
  );
}

export default DeleteBook;

import React, { useState } from 'react';

const Librarian = ({ library }) => {
  const { books, addBook, deleteBook, issueBook, returnBook, searchQuery, setSearchQuery } = library;
  
  const [form, setForm] = useState({ id: '', title: '', author: '', category: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = addBook(form);
    if (success) {
      setForm({ id: '', title: '', author: '', category: '' });
    }
  };

  return (
    <div>
      <h2>Librarian Management Panel</h2>
      
      {/* Add Book Form */}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Book ID" value={form.id} onChange={(e) => setForm({...form, id: e.target.value})} required />
        <input type="text" placeholder="Book Title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required />
        <input type="text" placeholder="Author Name" value={form.author} onChange={(e) => setForm({...form, author: e.target.value})} required />
        <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required />
        <button type="submit">Add Book</button>
      </form>

      {/* Search Input */}
      <div className="search-container">
        <input 
          type="text" 
          placeholder="Search master inventory by title..." 
          value={searchQuery} 
          onChange={(e) => setSearchQuery(e.target.value)} 
        />
      </div>

      {/* Book Records Matrix */}
      <h3>Master Inventory Book List</h3>
      {books.length === 0 ? (
        <p className="alert-empty">No books matching your criteria found in the inventory.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td><strong>{book.title}</strong></td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>
                    <span className={`status-badge ${book.status.toLowerCase()}`}>
                      {book.status}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button 
                        className="btn-issue"
                        onClick={() => issueBook(book.id)} 
                        disabled={book.status === 'Issued'}
                      >
                        Issue
                      </button>
                      <button 
                        className="btn-return"
                        onClick={() => returnBook(book.id)} 
                        disabled={book.status === 'Available'}
                      >
                        Return
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => deleteBook(book.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Librarian;
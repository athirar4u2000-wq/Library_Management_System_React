import React from 'react';

const Student = ({ library }) => {
  const { availableBooks, searchQuery, setSearchQuery } = library;

  return (
    <div>
      <h2>Student Book Browsing Directory</h2>

      {/* Search Bar */}
      <div className="search-container">
        <input 
          type="text" 
          placeholder="Search by title..." 
          value={searchQuery} 
          onChange={(e) => setSearchQuery(e.target.value)} 
        />
      </div>

      {/* Available Book View Only List */}
      <h3>Available Books on Shelf</h3>
      {availableBooks.length === 0 ? (
        <p className="alert-empty">No available books matching your query found on shelves.</p>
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
              </tr>
            </thead>
            <tbody>
              {availableBooks.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td><strong>{book.title}</strong></td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>
                    <span className="status-badge available">
                      {book.status}
                    </span>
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

export default Student;
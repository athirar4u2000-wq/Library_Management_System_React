import React, { useState } from 'react';
import { useLibrary } from './useLibrary';
import Librarian from './Librarian';
import Student from './Student';
import './App.css';

function App() {
  const library = useLibrary();
  const [role, setRole] = useState('librarian');

  return (
    <div className="container">
      <header>
        <h1>🏛️ Library Management System</h1>
        <div className="role-toggle-container">
          <button 
            className={`btn-nav ${role === 'librarian' ? 'active' : ''}`}
            onClick={() => { setRole('librarian'); library.setSearchQuery(''); }}
          >
            Librarian Workspace
          </button>
          <button 
            className={`btn-nav ${role === 'student' ? 'active' : ''}`}
            onClick={() => { setRole('student'); library.setSearchQuery(''); }}
          >
            Student Directory
          </button>
        </div>
      </header>

      {/* Real-time Counter Dashboard Grid Block */}
      <section className="dashboard-grid">
        <div className="stat-card stat-total">
          <h3>Total Books</h3>
          <p>{library.stats.totalBooks}</p>
        </div>
        <div className="stat-card stat-available">
          <h3>Available Books</h3>
          <p>{library.stats.totalAvailable}</p>
        </div>
        <div className="stat-card stat-issued">
          <h3>Issued Books</h3>
          <p>{library.stats.totalIssued}</p>
        </div>
      </section>

      <main>
        {role === 'librarian' ? (
          <Librarian library={library} />
        ) : (
          <Student library={library} />
        )}
      </main>
    </div>
  );
}

export default App;
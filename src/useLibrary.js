import { useState } from 'react';

const initialBooks = [
  { id: "M001", title: "Aadujeevitham", author: "Benyamin", category: "Malayalam Fiction", status: "Available" },
  { id: "M002", title: "Chemmeen", author: "Thakazhi Sivasankara Pillai", category: "Malayalam Classic", status: "Available" },
  { id: "M003", title: "Khasakkinte Itihasam", author: "O. V. Vijayan", category: "Malayalam Fiction", status: "Issued" },
  { id: "M004", title: "Balyakalasakhi", author: "Vaikom Muhammad Basheer", category: "Malayalam Romance", status: "Available" },
  { id: "M005", title: "Randamoozham", author: "M. T. Vasudevan Nair", category: "Malayalam Mythology", status: "Available" },
  { id: "M006", title: "Indulekha", author: "O. Chandu Menon", category: "Malayalam Historical", status: "Issued" },
  { id: "M007", title: "Naalukettu", author: "M. T. Vasudevan Nair", category: "Malayalam Drama", status: "Available" },
  { id: "M008", title: "Oru Desathinte Katha", author: "S. K. Pottekkatt", category: "Malayalam Autobiography", status: "Available" },
  { id: "M009", title: "Kayar", author: "Thakazhi Sivasankara Pillai", category: "Malayalam Epic", status: "Available" },
  { id: "M010", title: "Pathummayude Aadu", author: "Vaikom Muhammad Basheer", category: "Malayalam Humor", status: "Issued" }
];

export const useLibrary = () => {
  const [books, setBooks] = useState(initialBooks);
  const [searchQuery, setSearchQuery] = useState('');

  const addBook = (book) => {
    if (!book.id.trim() || !book.title.trim() || !book.author.trim() || !book.category.trim()) {
      alert('All fields are required.');
      return false;
    }
    
    const exists = books.some((b) => b.id.toLowerCase() === book.id.toLowerCase());
    if (exists) {
      alert('Error: Book ID must be unique.');
      return false;
    }

    const newBook = { ...book, status: 'Available' };
    setBooks([...books, newBook]);
    return true;
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const issueBook = (id) => {
    setBooks(books.map((book) => 
      book.id === id ? { ...book, status: 'Issued' } : book
    ));
  };

  const returnBook = (id) => {
    setBooks(books.map((book) => 
      book.id === id ? { ...book, status: 'Available' } : book
    ));
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableBooks = books.filter((book) => 
    book.status === 'Available' && book.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    books: filteredBooks,
    availableBooks,
    searchQuery,
    setSearchQuery,
    addBook,
    deleteBook,
    issueBook,
    returnBook,
    stats: {
      totalBooks: books.length,
      totalAvailable: books.filter((b) => b.status === 'Available').length,
      totalIssued: books.filter((b) => b.status === 'Issued').length,
    },
  };
};
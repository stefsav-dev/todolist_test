import React, { useState, useEffect } from 'react';

function SearchTodo({ onSearch }) {
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(search);
    }, 300); 
    return () => clearTimeout(timer);
  }, [search, onSearch]); 

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)} 
        placeholder="Search todo"
      />
    </div>
  );
}

export default SearchTodo;
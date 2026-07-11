import React, { useState } from 'react';
import { APP_USER } from '../config';

const Header = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <header className="glass sticky top-0 z-50 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
        <div className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
          <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 6h16v12H4z" opacity=".2"/>
            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM8 9h2v6H8zm4-2h2v8h-2zm4 4h2v4h-2z"/>
          </svg>
          CineMagic
        </div>
        <div className="text-xs text-textMuted sm:ml-2">
          <div>{APP_USER.email}</div>
          <div>UID: {APP_USER.userId}</div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="w-full sm:w-auto relative">
        <input
          type="text"
          placeholder="Search movies, shows..."
          className="w-full sm:w-80 bg-secondary/50 border border-white/20 text-white placeholder-textMuted rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <svg
          className="w-5 h-5 absolute left-3 top-2.5 text-textMuted pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </form>
    </header>
  );
};

export default Header;

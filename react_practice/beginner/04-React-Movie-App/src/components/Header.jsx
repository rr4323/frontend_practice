import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMovies } from '../store/moviesSlice';

const Header = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchMovies(query));
  };

  return (
    <header className='bg-gray-800 p-4 shadow-md'>
      <div className='container mx-auto flex justify-between items-center'>
        <Link to='/'>
          <h1 className='text-2xl font-bold text-yellow-400'>MovieDB</h1>
        </Link>
        <form onSubmit={handleSearch}>
          <input
            type='text'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search for a movie...'
            className='w-48 sm:w-64 p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400'
          />
        </form>
      </div>
    </header>
  );
};

export default Header;

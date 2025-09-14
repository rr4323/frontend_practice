import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className='text-center py-20'>
      <h1 className='text-6xl font-bold text-red-500 mb-4'>404</h1>
      <h2 className='text-3xl font-semibold mb-6'>Page Not Found</h2>
      <p className='text-lg mb-8'>Sorry, the page you are looking for does not exist.</p>
      <Link to='/' className='bg-yellow-400 text-gray-900 font-bold py-2 px-6 rounded hover:bg-yellow-500 transition-colors duration-300'>
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;

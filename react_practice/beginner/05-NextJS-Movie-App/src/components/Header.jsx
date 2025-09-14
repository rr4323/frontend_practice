import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className='bg-gray-800 p-4 shadow-md'>
      <div className='container mx-auto flex justify-between items-center'>
        <Link href='/'>
          <h1 className='text-2xl font-bold text-yellow-400'>NextMovie</h1>
        </Link>
        <nav>
          <Link href='/search' className='text-white hover:text-yellow-400'>
            Search
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const MovieCard = ({ movie }) => {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <Link href={`/movie/${movie.id}`}>
      <div className='bg-gray-800 rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300'>
        <Image 
          src={imageUrl} 
          alt={movie.title} 
          width={500} 
          height={750} 
          className='w-full' 
        />
        <div className='p-4'>
          <h3 className='text-lg font-bold truncate'>{movie.title}</h3>
          <p className='text-sm text-gray-400'>{movie.release_date}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;

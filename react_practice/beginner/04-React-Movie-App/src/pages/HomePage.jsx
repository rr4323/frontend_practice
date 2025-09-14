import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies } from '../store/moviesSlice';
import MovieCard from '../components/MovieCard';

const HomePage = () => {
  const dispatch = useDispatch();
  const { movies, status, error } = useSelector((state) => state.movies);

  useEffect(() => {
    // Fetch movies only if the list is empty
    if (status === 'idle') {
      dispatch(fetchMovies());
    }
  }, [status, dispatch]);

  let content;

  if (status === 'loading') {
    content = <p className='text-center text-lg'>Loading movies...</p>;
  } else if (status === 'succeeded') {
    content = (
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    );
  } else if (status === 'failed') {
    content = <p className='text-center text-red-500'>{error}</p>;
  }

  return (
    <div>
      <h2 className='text-3xl font-bold mb-6'>Popular Movies</h2>
      {content}
    </div>
  );
};

export default HomePage;

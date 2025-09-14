import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { API_KEY } from '../api/tmdb';

const MovieDetailPage = () => {
  const { id } = useParams(); // Get movie ID from URL
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        const response = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`);
        setMovie(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch movie details:', error);
        setLoading(false);
      }
    };

    fetchMovieDetail();
  }, [id]); // Refetch if the ID changes

  if (loading) {
    return <p className='text-center text-lg'>Loading details...</p>;
  }

  if (!movie) {
    return <p className='text-center text-lg'>Movie not found.</p>;
  }

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className='flex flex-col md:flex-row gap-8'>
      <img src={imageUrl} alt={movie.title} className='w-full md:w-1/3 rounded-lg shadow-lg' />
      <div className='md:w-2/3'>
        <h1 className='text-4xl font-bold mb-4'>{movie.title}</h1>
        <p className='text-gray-300 mb-4'>{movie.overview}</p>
        <div className='flex items-center mb-4'>
          <span className='text-yellow-400 font-bold text-xl mr-2'>Rating: {movie.vote_average.toFixed(1)} / 10</span>
        </div>
        <p><span className='font-bold'>Release Date:</span> {movie.release_date}</p>
        <p><span className='font-bold'>Genres:</span> {movie.genres.map(g => g.name).join(', ')}</p>
      </div>
    </div>
  );
};

export default MovieDetailPage;

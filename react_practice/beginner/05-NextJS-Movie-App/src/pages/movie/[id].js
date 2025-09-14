import axios from 'axios';
import Head from 'next/head';
import Image from 'next/image'; // Next.js's optimized Image component
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const MoviePage = ({ movie }) => {
  if (!movie) return <p>Loading...</p>;

  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div>
      <Head>
        <title>{movie.title}</title>
        <meta name="description" content={movie.overview} />
      </Head>

      <Header />

      <main className='container mx-auto px-4 py-8'>
        <div className='flex flex-col md:flex-row gap-8'>
          <Image 
            src={imageUrl} 
            alt={movie.title} 
            width={500}
            height={750}
            className='w-full md:w-1/3 rounded-lg shadow-lg' 
          />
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
      </main>

      <Footer />
    </div>
  );
};

export async function getStaticPaths() {
  // Get the first page of popular movies to generate paths for
  const res = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API_KEY}`);
  const movies = res.data.results;

  const paths = movies.map((movie) => ({
    params: { id: movie.id.toString() },
  }));

  return { paths, fallback: 'blocking' }; // fallback: 'blocking' will SSR if path not found
}

export async function getStaticProps({ params }) {
  const { id } = params;
  const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.TMDB_API_KEY}`);
  const movie = res.data;

  return {
    props: { movie },
    revalidate: 3600, // Re-generate page every hour
  };
}

export default MoviePage;

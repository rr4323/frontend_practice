import axios from 'axios';
import Head from 'next/head';
import MovieCard from '@/components/MovieCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home({ movies }) {
  return (
    <div>
      <Head>
        <title>Next.js Movie App</title>
        <meta name="description" content="A movie discovery app built with Next.js" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <main className='container mx-auto px-4 py-8'>
        <h1 className='text-3xl font-bold mb-6'>Popular Movies</h1>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

// This function runs at build time on the server.
export async function getStaticProps() {
  // Fetch data from external API
  const res = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API_KEY}`);
  const movies = res.data.results;

  // The value of the `props` key will be
  //  passed to the `Home` component
  return {
    props: {
      movies,
    },
    // Optional: re-generate the page every 1 hour
    revalidate: 3600, 
  };
}

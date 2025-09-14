import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import path from 'path';
import { promises as fs } from 'fs';

export default function HomePage({ products }) {
  return (
    <Layout>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to ShopNext</h1>
        <p className="text-xl text-gray-600 mt-2">Your one-stop shop for everything.</p>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Layout>
  );
}

// This function runs at build time on the server.
export async function getStaticProps() {
  const jsonDirectory = path.join(process.cwd(), 'data');
  const fileContents = await fs.readFile(jsonDirectory + '/products.json', 'utf8');
  const products = JSON.parse(fileContents);

  // For the homepage, we'll just feature the first 3 products.
  const featuredProducts = products.slice(0, 3);

  return {
    props: {
      products: featuredProducts,
    },
  };
}

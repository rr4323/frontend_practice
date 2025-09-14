import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';

const ProductsPage = ({ products }) => {
  return (
    <Layout>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Layout>
  );
};

export async function getStaticProps() {
  // We call our own API endpoint to get the products
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
  const products = await res.json();

  return {
    props: {
      products,
    },
  };
}

export default ProductsPage;

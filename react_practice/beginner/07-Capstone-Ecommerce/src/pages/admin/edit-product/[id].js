import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';

const EditProductPage = ({ productData }) => {
  const [product, setProduct] = useState(productData);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    const val = name === 'price' ? parseFloat(value) : value;
    setProduct((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/products/${product.id}`, product);
      router.push('/admin');
    } catch (error) {
      console.error('Failed to update product', error);
      alert('Failed to update product. Please check the console.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Product</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Title</label>
            <input type="text" name="title" value={product.title} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Price</label>
            <input type="number" name="price" value={product.price} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Description</label>
            <textarea name="description" value={product.description} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" rows="4" required></textarea>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Category</label>
            <input type="text" name="category" value={product.category} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Image URL</label>
            <input type="text" name="image" value={product.image} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="flex justify-end space-x-4">
            <button type="button" onClick={() => router.push('/admin')} className="bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600">Cancel</button>
            <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">Update Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export async function getServerSideProps(context) {
  const session = await getSession(context);

  if (!session) {
    return {
      redirect: {
        destination: '/admin/login',
        permanent: false,
      },
    };
  }

  const { id } = context.params;
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`);
  
  return {
    props: {
      productData: res.data,
      session,
    },
  };
}

export default EditProductPage;

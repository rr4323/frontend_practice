import React from 'react';
import Layout from '../../components/Layout';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart } from '../../store/slices/cartSlice';
import Image from 'next/image';
import Link from 'next/link';

const CartPage = () => {
  const dispatch = useDispatch();
  const { items, totalAmount, totalQuantity } = useSelector((state) => state.cart);

  const handleAddItem = (item) => {
    dispatch(addToCart(item));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <Layout>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="text-center">
          <p className="text-xl text-gray-600">Your cart is empty.</p>
          <Link href="/products">
            <span className="mt-4 inline-block bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600 transition-colors duration-300">Shop Now</span>
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b py-4">
                <div className="flex items-center space-x-4">
                  <div className="relative w-20 h-20">
                    <Image src={item.image} alt={item.title} layout="fill" objectFit="contain" />
                  </div>
                  <div>
                    <h2 className="font-bold">{item.title}</h2>
                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <button onClick={() => handleRemoveItem(item.id)} className="px-3 py-1 border rounded">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleAddItem(item)} className="px-3 py-1 border rounded">+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-xl font-bold mb-4">Cart Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Subtotal ({totalQuantity} items)</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <Link href="/checkout" className="block text-center w-full mt-6 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors duration-300">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CartPage;

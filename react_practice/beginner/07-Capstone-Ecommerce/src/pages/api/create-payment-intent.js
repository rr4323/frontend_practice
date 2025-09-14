import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// This is a mock function to get product details. In a real app, you'd fetch this from your database.
const getProductDetails = async (id) => {
  const products = [
    { id: 1, price: 109.95, title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops' },
    { id: 2, price: 22.3, title: 'Mens Casual Premium Slim Fit T-Shirts ' },
    { id: 3, price: 55.99, title: 'Mens Cotton Jacket' },
    { id: 4, price: 15.99, title: 'Mens Casual Slim Fit' },
    { id: 5, price: 695, title: 'John Hardy Women\'s Legends Naga Gold & Silver Dragon Station Chain Bracelet' },
    { id: 6, price: 168, title: 'Solid Gold Petite Micropave ' },
  ];
  return products.find(p => p.id === id);
};

const calculateOrderAmount = async (items) => {
  let total = 0;
  for (const item of items) {
    const product = await getProductDetails(item.id);
    if (product) {
      total += product.price * item.quantity;
    }
  }
  return Math.round(total * 100); // Amount in cents
};

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { items } = req.body;

    try {
      const amount = await calculateOrderAmount(items);

      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency: 'usd',
        // In the latest version of the API, specifying the `automatic_payment_methods` parameter is optional because Stripe enables its functionality by default.
        automatic_payment_methods: { enabled: true },
      });

      res.send({
        clientSecret: paymentIntent.client_secret,
      });
    } catch (error) {
      res.status(500).json({ statusCode: 500, message: error.message });
    }
  } else {
    res.setHeader('Allow', 'POST');
    res.status(405).end('Method Not Allowed');
  }
}

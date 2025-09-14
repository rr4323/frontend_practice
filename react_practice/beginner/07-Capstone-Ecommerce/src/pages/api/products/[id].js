import path from 'path';
import { promises as fs } from 'fs';

export default async function handler(req, res) {
  const { id } = req.query;
  const jsonDirectory = path.join(process.cwd(), 'data');
  const filePath = jsonDirectory + '/products.json';

  const fileContents = await fs.readFile(filePath, 'utf8');
  const products = JSON.parse(fileContents);

  if (req.method === 'GET') {
    const product = products.find((p) => p.id.toString() === id);
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } else if (req.method === 'PUT') {
    const updatedProduct = req.body;
    const productIndex = products.findIndex((p) => p.id.toString() === id);
    if (productIndex > -1) {
      products[productIndex] = { ...products[productIndex], ...updatedProduct };
      await fs.writeFile(filePath, JSON.stringify(products, null, 2));
      res.status(200).json(products[productIndex]);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } else if (req.method === 'DELETE') {
    const updatedProducts = products.filter((p) => p.id.toString() !== id);
    await fs.writeFile(filePath, JSON.stringify(updatedProducts, null, 2));
    res.status(200).json({ message: 'Product deleted successfully' });
  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

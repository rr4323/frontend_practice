import path from 'path';
import { promises as fs } from 'fs';

export default async function handler(req, res) {
  const jsonDirectory = path.join(process.cwd(), 'data');
  const filePath = jsonDirectory + '/products.json';

  if (req.method === 'GET') {
    const fileContents = await fs.readFile(filePath, 'utf8');
    res.status(200).json(JSON.parse(fileContents));
  } else if (req.method === 'POST') {
    try {
      const newProduct = req.body;

      const fileContents = await fs.readFile(filePath, 'utf8');
      const products = JSON.parse(fileContents);

      // Generate a new ID
      const maxId = products.reduce((max, p) => p.id > max ? p.id : max, 0);
      newProduct.id = maxId + 1;

      products.push(newProduct);

      await fs.writeFile(filePath, JSON.stringify(products, null, 2));

      res.status(201).json(newProduct);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create product', error: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

import express from 'express';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const categories = await Category.find();
  const products = await Product.find();

  const newCategories = categories.map((category) => {
    let image = '';
    let id = '';

    products.forEach(product => {
      if (product.category === category.category) {
        image = product.image;
        id= product._id;
      }
    })

    return (
      {
        id,
        name: category.category,
        image
      }
    );
  });

  res.json(newCategories);
});

export default router;
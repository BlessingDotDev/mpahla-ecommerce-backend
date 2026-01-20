import dotenv from 'dotenv';
import connectoDB from './config/database.js';
import products from './data/products.js';
import Product from './models/Product.js';

dotenv.config({
  path: './.env'
});

const importData = async () => {
  try {
    await connectoDB();

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("data imorted");
    process.exit();

  } catch (error) {
    console.error("error", error);
    process.exit(1);
  }
}

importData();


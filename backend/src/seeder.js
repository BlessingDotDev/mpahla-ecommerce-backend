import dotenv from 'dotenv';
import categories from './data/categories.js';
import {Category} from './models/Category.js';

dotenv.config({
  path: './.env'
});

export const importData = async () => {
  try {
    await Category.deleteMany();

    await Category.insertMany(categories);

    console.log("data imorted");
    process.exit();

  } catch (error) {
    console.error("error", error);
    process.exit(1);
  }
}

importData();

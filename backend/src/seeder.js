import dotenv from 'dotenv';
import cart from "./data/cart.js";
import {Cart} from './models/Cart.js';

dotenv.config({
  path: './.env'
});

export const importData = async () => {
  try {
    await Cart.deleteMany();

    await Cart.insertMany(cart);

    console.log("data imorted");
    process.exit();

  } catch (error) {
    console.error("error", error);
    process.exit(1);
  }
}

importData();

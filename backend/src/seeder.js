import dotenv from 'dotenv';
import deliveryOptions from './data/deliveryOptions.js';
import {DeliveryOption} from './models/DeliveryOption.js';

dotenv.config({
  path: './.env'
});

export const importData = async () => {
  try {
    await DeliveryOption.deleteMany();

    await DeliveryOption.insertMany(deliveryOptions);

    console.log("data imorted");
    process.exit();

  } catch (error) {
    console.error("error", error);
    process.exit(1);
  }
}

importData();

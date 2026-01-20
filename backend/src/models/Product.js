import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: String,
    brand: String,
    priceCents: Number,
    image: String,
    category: String,
    size: [String],
    ratings: {
      starts: Number,
      counts: Number
    }
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);

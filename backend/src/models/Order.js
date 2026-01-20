import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        product: Object,
        quantity: Number
      }
    ],
    totalPriceCents: Number,
    status: {
      type: String,
      default: "pending"
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);

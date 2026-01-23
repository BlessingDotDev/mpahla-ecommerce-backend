import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderTime: {
      type: Date,
      required: true,
      default: Date.now
    },

    totalCostCents: {
      type: Number,
      required: true,
      min: 0
    },
    
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },
        quantity: {
          type: Number,
          required: true,
          min: 1
        },
        estimatedDeliveryTime: {
          type: Date,
          required: true
        }
      }
    ]
  },
  { timestamps: true } 
);

export const Order = mongoose.model("Order", orderSchema);

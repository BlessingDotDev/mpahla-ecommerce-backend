import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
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

    deliveryOption: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DeliveryOption",
      required: true
    }
  },
  
  { timestamps: true } 
);


export const Cart = mongoose.model("Cart", cartSchema);

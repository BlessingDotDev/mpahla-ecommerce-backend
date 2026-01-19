const mongoose = require("mongoose");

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

module.exports = mongoose.model("Product", productSchema);

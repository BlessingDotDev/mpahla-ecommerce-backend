const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

const router = express.Router();

// Get cart
router.get("/", async (req, res) => {
  let cart = await Cart.findOne().populate("items.product");

  if (!cart) {
    cart = await Cart.create({ items: [] });
  }

  res.json(cart);
});

// Add to cart
router.post("/add", async (req, res) => {
  const { productId } = req.body;

  let cart = await Cart.findOne();
  if (!cart) cart = await Cart.create({ items: [] });

  const itemIndex = cart.items.findIndex(
    item => item.product.toString() === productId
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += 1;
  } else {
    cart.items.push({ product: productId });
  }

  await cart.save();
  res.json(cart);
});

module.exports = router;

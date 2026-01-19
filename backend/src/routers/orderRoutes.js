const express = require("express");
const Cart = require("../models/Cart");
const Order = require("../models/Order");

const router = express.Router();

// Create order
router.post("/", async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.priceCents * item.quantity,
    0
  );

  const order = await Order.create({
    items: cart.items.map(item => ({
      product: item.product,
      quantity: item.quantity
    })),
    totalPriceCents: total
  });

  // clear cart
  cart.items = [];
  await cart.save();

  res.json(order);
});

module.exports = router;

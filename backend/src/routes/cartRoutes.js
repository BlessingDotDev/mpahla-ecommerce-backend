import express from "express";

import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  getCartSummary
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/:cartId", getCart);
router.post("/:cartId/items", addToCart);
router.put("/:cartId/items/:itemId", updateCartItem);
router.delete("/:cartId/items/:itemId", removeCartItem);
router.delete("/:cartId/items", clearCart);
router.get("/:cartId/summary", getCartSummary);

export default router;

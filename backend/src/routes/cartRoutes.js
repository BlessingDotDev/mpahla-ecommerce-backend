import express from "express";
import {
  getCart,
  addItemToCart,
  updateCartItem,
  removeItemFromCart,
  clearCart,
  getCartTotal
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/", getCart);                 // Get cart
router.post("/", addItemToCart);           // Add item to cart
router.put("/:id", updateCartItem);        // Update item
router.delete("/:id", removeItemFromCart); // Remove item
router.delete("/", clearCart);             // Clear cart
router.get("/total/amount", getCartTotal); // Get total

export default router;

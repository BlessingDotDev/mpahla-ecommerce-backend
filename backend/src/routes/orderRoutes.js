import express from "express";
import {
  placeOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
} from "../controllers/orderController.js";

const router = express.Router();

// Create a new order (from cart or direct)
router.post("/", placeOrder);

// Get all orders
router.get("/", getOrders);

// Get single order by ID
router.get("/:orderId", getOrderById);

// Update order
router.put("/:orderId", updateOrder);

// Delete order
router.delete("/:orderId", deleteOrder);

export default router;

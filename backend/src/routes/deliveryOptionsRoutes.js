import express from "express";
import {
  getDeliveryOptions,
  getDeliveryOptionById,
  createDeliveryOption,
  updateDeliveryOption,
  deleteDeliveryOption
} from "../controllers/deliveryOptionsController.js";

const router = express.Router();

// List all delivery options
router.get("/", getDeliveryOptions);

// Get single option
router.get("/:id", getDeliveryOptionById);

// Create new option
router.post("/", createDeliveryOption);

// Update option
router.put("/:id", updateDeliveryOption);

// Delete option
router.delete("/:id", deleteDeliveryOption);

export default router;

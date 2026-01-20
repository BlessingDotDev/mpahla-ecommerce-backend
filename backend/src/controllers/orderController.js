import { Order } from "../models/ordersModel.js";
import { Cart } from "../models/cartModel.js"; // optional if placing from cart
import mongoose from "mongoose";

/**
 * Place a new order
 * Either from frontend cart data or from backend cartId
 */
export const placeOrder = async (req, res) => {
  try {
    const { cartId, products, totalCostCents } = req.body;

    let orderProducts = [];

    if (cartId) {
      // Fetch cart items
      const cart = await Cart.findById(cartId);
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: "Cart is empty or invalid" });
      }

      orderProducts = cart.items.map(item => ({
        product: item.product,
        quantity: item.quantity,
        estimatedDeliveryTime: item.deliveryOption // assuming deliveryOption is Date or you adjust
      }));
    } else if (products) {
      // Directly from frontend
      orderProducts = products.map(p => ({
        product: mongoose.Types.ObjectId(p.product),
        quantity: p.quantity,
        estimatedDeliveryTime: new Date(p.estimatedDeliveryTime)
      }));
    } else {
      return res.status(400).json({ message: "No products or cart provided" });
    }

    const order = await Order.create({
      orderTime: new Date(),
      totalCostCents,
      products: orderProducts
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get all orders
 */
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("products.product");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get single order by ID
 */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate(
      "products.product"
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update order (example: change totalCost, or product quantity/delivery)
 */
export const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const updates = req.body;

    const order = await Order.findByIdAndUpdate(orderId, updates, { new: true });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete an order
 */
export const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findByIdAndDelete(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import { Order } from "../models/Order.js";
import { Cart } from "../models/Cart.js"; // optional if placing from cart
//import mongoose from "mongoose";

/**
 * Place a new order
 * Either from frontend cart data or from backend cartId
 */

export const placeOrder = async (req, res) => {
  console.log("REQ BODY:", req.body);
  console.log("cart is array:", Array.isArray(req.body.cart));
  console.log("totalPriceCents:", req.body.totalPriceCents);
  try {
    const { cart, totalPriceCents } = req.body;

    if (!Array.isArray(cart) || cart.length === 0) {
      return res.status(400).json({
        message: "Cart array is required"
      });
    }

    if (!totalPriceCents) {
      return res.status(400).json({
        message: "totalPriceCents is required"
      });
    }

    // Convert cart items → order products
    const orderProducts = cart.map(item => ({
      product: item.product,
      quantity: item.quantity,
      deliveryOption: item.deliveryOption
    }));

    const order = await Order.create({
      orderTime: new Date(),
      totalPriceCents,
      products: orderProducts
    });

    res.status(201).json({
      id: order._id
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET ALL ORDERS
 */
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("products.product")
      .populate("products.deliveryOption");

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET SINGLE ORDER BY ID
 */
export const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId)
      .populate("products.product")
      .populate("products.deliveryOption");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * UPDATE ORDER
 * Allowed updates:
 * - totalPriceCents
 * - products
 */
export const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { totalPriceCents, products } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (totalPriceCents !== undefined) {
      order.totalPriceCents = totalPriceCents;
    }

    if (products) {
      order.products = products;
    }

    await order.save();

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * DELETE ORDER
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

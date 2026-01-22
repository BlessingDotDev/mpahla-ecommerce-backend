import { Cart } from "../models/Cart.js";

/**
 * Get all cart items (the user's cart)
 */
export const getCart = async (req, res) => {
  try {
    const cartItems = await Cart.find()
      .populate("product")
      .populate("deliveryOption");

    res.status(200).json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Add item to cart
 */
export const addItemToCart = async (req, res) => {
  try {
    const { product, quantity, deliveryOption } = req.body;

    // check if product already exists in cart
    const existingItem = await Cart.findOne({ product });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();

      return res.status(200).json(existingItem);
    }

    const newItem = await Cart.create({
      product,
      quantity,
      deliveryOption
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update cart item quantity or delivery option
 */
export const updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, deliveryOption } = req.body;

    const item = await Cart.findById(id);
    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    if (quantity !== undefined) item.quantity = quantity;
    if (deliveryOption) item.deliveryOption = deliveryOption;

    await item.save();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Remove a single item from cart
 */
export const removeItemFromCart = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Cart.findByIdAndDelete(id);
    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.status(200).json({ message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Remove all items from cart
 */
export const clearCart = async (req, res) => {
  try {
    await Cart.deleteMany();
    res.status(200).json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get cart total
 * (assumes product has a price field)
 */
export const getCartTotal = async (req, res) => {
  try {
    const cartItems = await Cart.find().populate("product");

    const total = cartItems.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);

    res.status(200).json({ total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

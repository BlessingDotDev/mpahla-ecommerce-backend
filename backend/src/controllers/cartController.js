import { Cart } from "../models/cartModel.js";

//creates a cart if it doesnt exist

export const getCart = async (req, res) => {
  try {
    let cart;

    if (req.params.cartId) {
      cart = await Cart.findById(req.params.cartId)
        .populate("items.product")
        .populate("items.deliveryOption");
    }

    if (!cart) {
      cart = await Cart.create({ items: [] });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Add items to cart merge if they already exist

export const addToCart = async (req, res) => {
  try {
    const { cartId } = req.params;
    const { product, quantity = 1, deliveryOption } = req.body;

    let cart = await Cart.findById(cartId);

    if (!cart) {
      cart = await Cart.create({ items: [] });
    }

    const existingItem = cart.items.find(
      item =>
        item.product.toString() === product &&
        item.deliveryOption.toString() === deliveryOption
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product, quantity, deliveryOption });
    }

    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//update cart items
export const updateCartItem = async (req, res) => {
  try {
    const { cartId, itemId } = req.params;
    const { quantity, deliveryOption } = req.body;

    const cart = await Cart.findOneAndUpdate(
      { _id: cartId, "items._id": itemId },
      {
        $set: {
          "items.$.quantity": quantity,
          "items.$.deliveryOption": deliveryOption
        }
      },
      { new: true }
    );

    if (!cart) {
      return res.status(404).json({ message: "Cart or item not found" });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//Remove one item
export const removeCartItem = async (req, res) => {
  try {
    const { cartId, itemId } = req.params;

    const cart = await Cart.findByIdAndUpdate(
      cartId,
      { $pull: { items: { _id: itemId } } },
      { new: true }
    );

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//Clear the entire cart 
export const clearCart = async (req, res) => {
  try {
    const { cartId } = req.params;

    const cart = await Cart.findByIdAndUpdate(
      cartId,
      { items: [] },
      { new: true }
    );

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//get cart total
export const getCartSummary = async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.cartId)
      .populate("items.product")
      .populate("items.deliveryOption");

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    res.status(200).json({
      itemsCount: cart.items.length,
      subtotal
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

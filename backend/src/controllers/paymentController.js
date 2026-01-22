import { Cart } from "../models/Cart.js";

const TAX_RATE = 0.1; // 10%

export const getPaymentSummary = async (req, res) => {
  try {
    const cartItems = await Cart.find()
      .populate("product", "priceCents")
      .populate("deliveryOption", "priceCents");

    let quantity = 0;
    let productPriceCents = 0;
    let shippingPriceCents = 0;

    for (const item of cartItems) {
      quantity += item.quantity;

      if (item.product) {
        productPriceCents += item.product.priceCents * item.quantity;
      }

      if (item.deliveryOption) {
        shippingPriceCents += item.deliveryOption.priceCents;
      }
    }

    const totalBeforeTax = productPriceCents + shippingPriceCents;
    const taxCents = Math.round(totalBeforeTax * TAX_RATE);
    const totalCents = totalBeforeTax + taxCents;

    res.status(200).json({
      quantity,
      productPriceCents,
      shippingPriceCents,
      totalBeforeTax,
      taxCents,
      totalCents
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

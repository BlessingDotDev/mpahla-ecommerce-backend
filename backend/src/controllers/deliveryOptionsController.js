import { DeliveryOption } from "../models/DeliveryOption.js";

/**
 * Get all delivery options
 */

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const getDeliveryOptions = async (req, res) => {
  try {
    const options = await DeliveryOption.find();
    const now = Date.now();

    const optionsWithETA = options.map(option => ({
        ...option.toObject(),
        estimatedDeliveryTimeMs: now + option.deliveryDays * DAY_IN_MS
    }));

    res.status(200).json(optionsWithETA);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get a single delivery option by ID
 */
export const getDeliveryOptionById = async (req, res) => {
  try {
    const option = await DeliveryOption.findById(req.params.id);
    if (!option) return res.status(404).json({ message: "Delivery option not found" });
    res.status(200).json(option);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new delivery option
 */
export const createDeliveryOption = async (req, res) => {
  try {
    const { deliveryDays, priceCents } = req.body;

    const option = await DeliveryOption.create({ deliveryDays, priceCents });
    res.status(201).json(option);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update a delivery option
 */
export const updateDeliveryOption = async (req, res) => {
  try {
    const { deliveryDays, priceCents } = req.body;

    const option = await DeliveryOption.findByIdAndUpdate(
      req.params.id,
      { deliveryDays, priceCents },
      { new: true }
    );

    if (!option) return res.status(404).json({ message: "Delivery option not found" });

    res.status(200).json(option);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete a delivery option
 */
export const deleteDeliveryOption = async (req, res) => {
  try {
    const option = await DeliveryOption.findByIdAndDelete(req.params.id);
    if (!option) return res.status(404).json({ message: "Delivery option not found" });

    res.status(200).json({ message: "Delivery option deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

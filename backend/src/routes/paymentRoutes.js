import express from "express";
import { getPaymentSummary } from "../controllers/paymentController.js";

const router = express.Router();

router.get("/summary", getPaymentSummary);

export default router;

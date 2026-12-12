import express from "express";
import { getUserInvoices, payInvoice } from "../controllers/invoiceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", protect, getUserInvoices);
router.put("/:id/pay", protect, payInvoice);

export default router;
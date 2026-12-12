import express from "express";
import { getUserPrescriptions } from "../controllers/prescriptionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", protect, getUserPrescriptions);

export default router;
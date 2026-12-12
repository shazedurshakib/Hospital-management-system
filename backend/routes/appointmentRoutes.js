import express from "express";
import { createAppointment, getUserAppointments, getBookedSlots, getDoctors } from "../controllers/appointmentController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// ⬇️ এই রাউটটি ডাক্তারদের লিস্ট নিয়ে আসবে
router.get("/doctors", protect, getDoctors);

// আগের রাউটগুলো
router.get("/booked-slots", protect, getBookedSlots);
router.route("/")
  .post(protect, upload.single("reportImage"), createAppointment)
  .get(protect, getUserAppointments);

export default router;
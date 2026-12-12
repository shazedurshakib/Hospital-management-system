import express from "express";
import { 
  getAllPatients, 
  createRecordByDoctor, 
  createPrescriptionByDoctor, 
  createInvoiceByDoctor,
  getPatientAppointments,
  getDoctorAppointments, // ⬅️ নতুন
  getUsersByRole,
  createUserByAdmin,
  deleteUserByAdmin
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// ==========================================
// ⬇️ Super Admin Routes (শুধু অ্যাডমিন পারবে) ⬇️
// ==========================================
router.get("/users", protect, authorizeRoles("admin"), getUsersByRole);
router.post("/users", protect, authorizeRoles("admin"), createUserByAdmin);
router.delete("/users/:id", protect, authorizeRoles("admin"), deleteUserByAdmin);


// ==========================================
// ⬇️ Doctor Routes (শুধু ডাক্তার পারবে) ⬇️
// ==========================================
// ডাক্তারের নিজের অ্যাপয়েন্টমেন্ট লিস্ট
router.get("/doctor-appointments", protect, authorizeRoles("doctor"), getDoctorAppointments);

// ডাক্তার রেকর্ড তৈরি করতে পারবে (ছবি সহ)
router.post("/records", protect, authorizeRoles("doctor"), upload.array("images", 5), createRecordByDoctor); 

// ডাক্তার প্রেসক্রিপশন তৈরি করতে পারবে
router.post("/prescriptions", protect, authorizeRoles("doctor"), createPrescriptionByDoctor);


// ==========================================
// ⬇️ Doctor, Nurse & Admin Routes ⬇️
// ==========================================
// সবাই রোগীর লিস্ট দেখতে পারবে
router.get("/patients", protect, authorizeRoles("doctor", "nurse", "admin"), getAllPatients);

// ডাক্তার এবং অ্যাডমিন বিল তৈরি করতে পারবে
router.post("/invoices", protect, authorizeRoles("doctor", "admin"), createInvoiceByDoctor);

// নির্দিষ্ট রোগীর অ্যাপয়েন্টমেন্ট দেখা
router.get("/appointments/:patientId", protect, authorizeRoles("doctor", "nurse", "admin"), getPatientAppointments);

export default router;  
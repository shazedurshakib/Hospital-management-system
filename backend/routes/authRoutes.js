import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js"; // এখানে .js আছে কিনা দেখুন

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
import { 
  getAllPatients, 
  createRecordByDoctor, 
  createPrescriptionByDoctor,
  createInvoiceByDoctor // ⬅️ নতুন যোগ করুন
} from "../controllers/adminController.js";

// ... (অন্যান্য রাউটের নিচে)
router.post("/invoices", createInvoiceByDoctor);
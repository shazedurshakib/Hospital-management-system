import express from "express";
import { getUserRecords } from "../controllers/recordController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", protect, getUserRecords);

export default router;
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import recordRoutes from "./routes/recordRoutes.js";
import prescriptionRoutes from "./routes/prescriptionRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import sslcommerzRoutes from "./routes/sslcommerzRoutes.js";

import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
connectDB();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ⬇️ ডাইনামিক CORS (যেকোনো Vercel লিংক অটোমেটিক Allow করবে) ⬇️
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    
    // যদি লিংকের শেষে .vercel.app থাকে অথবা লোকালহোস্ট হয়
    if (origin.endsWith('.vercel.app') || origin === "http://localhost:5173") {
      return callback(null, true);
    } else {
      return callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// uploads ফোল্ডার পাবলিক করা
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// সব রাউট
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/payment", sslcommerzRoutes);

app.get("/", (req, res) => {
  res.send("HMS Backend API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
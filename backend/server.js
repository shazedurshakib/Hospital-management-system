import dns from "dns";
import 'global-agent/bootstrap.js';
dns.setDefaultResultOrder("ipv4first"); // ⬅️ এই লাইনটি যোগ করুন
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

// ⬇️ path এবং url মডিউল
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
connectDB();

const app = express();

// ⬇️ __dirname বের করার জন্য (ES Module-এ ডিফল্টভাবে থাকে না)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ⬇️ এটি uploads ফোল্ডারকে ব্রাউজার থেকে অ্যাক্সেস করার অনুমতি দেবে
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("HMS Backend API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
import sslcommerzRoutes from "./routes/sslcommerzRoutes.js";
// ... (অন্যান্য app.use এর নিচে)
app.use("/api/payment", sslcommerzRoutes);
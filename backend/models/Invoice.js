import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    patientName: { type: String, required: true },
    description: { type: String, required: true }, // যেমন: "Consultation Fee", "Lab Test"
    amount: { type: Number, required: true },
    status: { type: String, default: "Unpaid" }, // Unpaid, Paid
    transactionId: { type: String }, // ⬅️ SSLCommerz এর জন্য নতুন যোগ করা হলো
    date: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);
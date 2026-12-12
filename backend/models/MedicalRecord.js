import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    title: { type: String, required: true },
    doctor: { type: String, required: true },
    date: { type: String, required: true },
    type: { type: String, required: true },
    images: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("MedicalRecord", medicalRecordSchema);
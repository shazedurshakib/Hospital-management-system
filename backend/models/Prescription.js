import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    doctor: { type: String, required: true },
    medicines: [
      {
        name: { type: String, required: true },
        dose: { type: String, required: true },
        duration: { type: String, required: true },
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Prescription", prescriptionSchema);
import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    patientName: { type: String, required: true },
    doctor: { type: String, required: true },
    specialty: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, default: "Pending" },
        symptoms: { type: String }, // 
    reportImage: { type: String }, // 
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
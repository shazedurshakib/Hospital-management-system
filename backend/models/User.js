import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "patient" },
  specialty: { type: String }, // ⬅️ নতুন যোগ করা হলো (ডাক্তারদের স্পেশালিটির জন্য)
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
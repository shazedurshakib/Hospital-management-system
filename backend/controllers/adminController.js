import User from "../models/User.js";
import MedicalRecord from "../models/MedicalRecord.js";
import Prescription from "../models/Prescription.js";
import Invoice from "../models/Invoice.js";
import Appointment from "../models/Appointment.js";
import bcrypt from "bcryptjs";

// ==========================================
// ⬇️ ডাক্তার এবং নার্সদের জন্য ফাংশন ⬇️
// ==========================================

// ১. সব রোগীকে দেখা (প্রয়োজনে ব্যবহার হবে)
export const getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: "patient" }).select("-password");
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: "Error fetching patients" });
  }
};

// ২. নতুন মেডিকেল রেকর্ড তৈরি করা (ছবি সহ)
export const createRecordByDoctor = async (req, res) => {
  try {
    const { patientId, title, doctor, date, type, details } = req.body; 
    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const record = await MedicalRecord.create({ 
      patientId, title, doctor, date, type, details, images 
    });
    
    res.status(201).json(record);
  } catch (error) {
    console.error("RECORD ERROR:", error);
    res.status(500).json({ message: "Failed to create record" });
  }
};

// ৩. নতুন প্রেসক্রিপশন তৈরি করা (একাধিক ঔষধের জন্য)
export const createPrescriptionByDoctor = async (req, res) => {
  try {
    const { patientId, doctor, medicines } = req.body; 
    const prescription = await Prescription.create({ patientId, doctor, medicines });
    res.status(201).json(prescription);
  } catch (error) {
    console.error("PRESCRIPTION ERROR:", error);
    res.status(500).json({ message: "Failed to create prescription" });
  }
};

// ৪. নতুন বিল বা ইনভয়েস তৈরি করা
export const createInvoiceByDoctor = async (req, res) => {
  try {
    const { patientId, patientName, description, amount, date } = req.body;
    const invoice = await Invoice.create({ patientId, patientName, description, amount, date });
    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({ message: "Failed to create invoice" });
  }
}; 

// ৫. নির্দিষ্ট রোগীর অ্যাপয়েন্টমেন্ট দেখা 
export const getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.params.patientId }).sort({ createdAt: -1 });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
};

// ৬. ⬇️ নতুন: ডাক্তারের নিজের সব অ্যাপয়েন্টমেন্ট দেখা ⬇️
export const getDoctorAppointments = async (req, res) => {
  try {
    // req.user.name দিয়ে লগইন করা ডাক্তারের অ্যাপয়েন্টমেন্ট খোঁজা হচ্ছে
    const appointments = await Appointment.find({ doctor: req.user.name }).sort({ createdAt: -1 });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch doctor appointments" });
  }
};


// ==========================================
// ⬇️ Super Admin-এর জন্য ফাংশন ⬇️
// ==========================================

// ৭. নির্দিষ্ট রোলের সব ইউজার দেখা (Doctor, Nurse, Patient)
export const getUsersByRole = async (req, res) => {
  try {
    const { role } = req.query; 
    const query = role ? { role } : {};
    const users = await User.find(query).select("-password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

// ৮. অ্যাডমিন কর্তৃক নতুন ডাক্তার বা নার্স তৈরি করা
export const createUserByAdmin = async (req, res) => {
  try {
    const { name, email, password, role, specialty } = req.body; 
    
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ 
      name, email, password: hashedPassword, role, specialty 
    });
    
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.error("CREATE USER ERROR:", error);
    res.status(500).json({ message: "Failed to create user" });
  }
};

// ৯. ইউজার ডিলিট করা (Super Admin)
export const deleteUserByAdmin = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" });
  }
};
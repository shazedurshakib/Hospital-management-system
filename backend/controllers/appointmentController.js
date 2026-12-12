import Appointment from "../models/Appointment.js";
import User from "../models/User.js"; // ⬅️ User মডেল ইমপোর্ট করা হলো

export const createAppointment = async (req, res) => {
  try {
    const { doctor, specialty, date, time, symptoms } = req.body;
    const reportImage = req.file ? `/uploads/${req.file.filename}` : null;

    const appointment = await Appointment.create({
      patientId: req.user._id,
      patientName: req.user.name,
      doctor,
      specialty,
      date,
      time,
      symptoms,   
      reportImage,
    });

    res.status(201).json(appointment);
  } catch (error) {
    console.error("APPOINTMENT ERROR:", error);
    res.status(500).json({ message: "Failed to book appointment" });
  }
};

export const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
};

export const getBookedSlots = async (req, res) => {
  try {
    const { doctor, date } = req.query;
    if (!doctor || !date) return res.status(400).json({ message: "Doctor and date required" });

    const appointments = await Appointment.find({ 
      doctor: doctor, 
      date: date, 
      status: { $ne: "Cancelled" } 
    });

    const bookedTimes = appointments.map(app => app.time);
    res.status(200).json(bookedTimes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ⬇️ নতুন ফাংশন: ডাটাবেস থেকে সব ডাক্তারদের লিস্ট আনা
export const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("name email specialty");
    res.status(200).json(doctors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch doctors" });
  }
};
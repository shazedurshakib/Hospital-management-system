export const stats = [
  { label: "Upcoming Appointments", value: 3, icon: "calendar", tone: "primary" },
  { label: "Medical Records", value: 12, icon: "file", tone: "indigo" },
  { label: "Active Prescriptions", value: 2, icon: "pill", tone: "amber" },
  { label: "Pending Bills", value: "৳ 4,500", icon: "card", tone: "rose" },
];

export const appointments = [
  { id: "AP-101", doctor: "Dr. Ayesha Rahman", specialty: "Cardiology", date: "2025-01-12", time: "10:30 AM", status: "Confirmed" },
  { id: "AP-102", doctor: "Dr. Tanvir Hasan", specialty: "Dermatology", date: "2025-01-18", time: "02:00 PM", status: "Pending" },
  { id: "AP-103", doctor: "Dr. Farhana Akter", specialty: "Pediatrics", date: "2025-01-22", time: "11:15 AM", status: "Confirmed" },
];

export const doctors = [
  { id: "D1", name: "Dr. Ayesha Rahman", specialty: "Cardiology" },
  { id: "D2", name: "Dr. Tanvir Hasan", specialty: "Dermatology" },
  { id: "D3", name: "Dr. Farhana Akter", specialty: "Pediatrics" },
  { id: "D4", name: "Dr. Rakib Chowdhury", specialty: "Orthopedics" },
];

export const allSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "02:00 PM", "02:30 PM", "03:00 PM"];
export const bookedSlots = ["10:30 AM", "02:00 PM"];

export const records = [
  { id: "R-201", title: "Complete Blood Count", doctor: "Dr. Ayesha Rahman", date: "2024-12-20", type: "Lab Report" },
  { id: "R-202", title: "Chest X-Ray", doctor: "Dr. Rakib Chowdhury", date: "2024-11-11", type: "Radiology" },
  { id: "R-203", title: "ECG Report", doctor: "Dr. Ayesha Rahman", date: "2024-10-02", type: "Cardiology" },
];

export const prescriptions = [
  { id: "P-301", medicine: "Napa Extend 665mg", dose: "1 tablet, 3x daily", duration: "5 days", doctor: "Dr. Tanvir Hasan" },
  { id: "P-302", medicine: "Omeprazole 20mg", dose: "1 capsule, before breakfast", duration: "14 days", doctor: "Dr. Ayesha Rahman" },
];

export const invoices = [
  { id: "INV-901", date: "2024-12-20", amount: 1500, status: "Paid" },
  { id: "INV-902", date: "2025-01-05", amount: 3000, status: "Unpaid" },
];
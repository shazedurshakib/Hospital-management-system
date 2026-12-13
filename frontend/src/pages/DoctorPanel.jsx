import { useState, useEffect } from "react"; // Developed by Mashruba Mahbub
import { useAuth } from "../context/AuthContext";
import { FilePlus, Pill, CreditCard, CalendarDays, Image as ImageIcon, X, Upload, Stethoscope } from "lucide-react";

export default function DoctorPanel() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]); 
  const [selectedPatient, setSelectedPatient] = useState(""); 
  const [selectedPatientName, setSelectedPatientName] = useState(""); 
  
  const [recordForm, setRecordForm] = useState({ title: "", type: "Lab Report", date: "", details: "", files: null });
  const [prescMedicines, setPrescMedicines] = useState([{ name: "", dose: "", duration: "" }]);
  const [invoiceForm, setInvoiceForm] = useState({ description: "", amount: "", date: new Date().toISOString().split("T")[0] });
  const [msg, setMsg] = useState("");

  // ⬇️ এক জায়গায় Base URL সেট করে নিলাম ⬇️
  const API_BASE_URL = "https://hms-backend-yh4s.onrender.com";

  // ১. ডাক্তারের সব অ্যাপয়েন্টমেন্ট লোড করা
  useEffect(() => {
    const fetchDoctorAppts = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/admin/doctor-appointments`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) setAppointments(await res.json());
      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };
    if (user) fetchDoctorAppts();
  }, [user]);

  // রোগী সিলেক্ট করার ফাংশন
  const handleSelectPatient = (patientId, patientName) => {
    setSelectedPatient(patientId);
    setSelectedPatientName(patientName);
    setMsg(""); 
  };

  // ২. রেকর্ড তৈরি করা
  const handleCreateRecord = async (e) => {
    e.preventDefault();
    setMsg("");
    const formData = new FormData();
    formData.append("patientId", selectedPatient);
    formData.append("doctor", user.name);
    formData.append("title", recordForm.title);
    formData.append("type", recordForm.type);
    formData.append("date", recordForm.date);
    formData.append("details", recordForm.details);
    
    if (recordForm.files) {
      for (let i = 0; i < recordForm.files.length; i++) {
        formData.append("images", recordForm.files[i]); 
      }
    }

    try {
      // ⬇️ এখানে লিংকের ভুলটি ঠিক করা হয়েছে ⬇️
      const res = await fetch(`${API_BASE_URL}/api/admin/records`, {
        method: "POST",
        headers: { Authorization: `Bearer ${user.token}` },
        body: formData,
      });

      if (res.ok) { 
        setMsg(`Medical Record created for ${selectedPatientName}!`); 
        setRecordForm({ title: "", type: "Lab Report", date: "", details: "", files: null }); 
      } else {
        const data = await res.json();
        alert(data.message || "Failed to create record. Check console.");
        setMsg("Failed to create record!");
      }
    } catch (error) {
      console.error("CREATE RECORD ERROR:", error);
      alert("Network Error: Server might be waking up. Please try again.");
    }
  };

  // ৩. প্রেসক্রিপশন তৈরি করা
  const handleCreatePrescription = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/prescriptions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ 
          patientId: selectedPatient, 
          doctor: user.name, 
          medicines: prescMedicines 
        }),
      });
      
      if (res.ok) { 
        setMsg(`Prescription created for ${selectedPatientName}!`); 
        setPrescMedicines([{ name: "", dose: "", duration: "" }]); 
      } else {
        const data = await res.json();
        alert(data.message || "Failed to create prescription.");
      }
    } catch (error) {
      console.error("CREATE PRESCRIPTION ERROR:", error);
      alert("Network Error: Please try again.");
    }
  };

  // ৪. ইনভয়েস তৈরি করা
  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/invoices`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ ...invoiceForm, patientId: selectedPatient, patientName: selectedPatientName }),
      });
      
      if (res.ok) { 
        setMsg(`Invoice created for ${selectedPatientName}!`); 
        setInvoiceForm({ description: "", amount: "", date: new Date().toISOString().split("T")[0] }); 
      } else {
        const data = await res.json();
        alert(data.message || "Failed to generate invoice.");
      }
    } catch (error) {
      console.error("CREATE INVOICE ERROR:", error);
      alert("Network Error: Please try again.");
    }
  };

  // ঔষধ হ্যান্ডলিং
  const handleAddMedicine = () => setPrescMedicines([...prescMedicines, { name: "", dose: "", duration: "" }]);
  const handleRemoveMedicine = (index) => {
    const newMeds = [...prescMedicines];
    newMeds.splice(index, 1);
    setPrescMedicines(newMeds);
  };
  const handleMedicineChange = (index, field, value) => {
    const newMeds = [...prescMedicines];
    newMeds[index][field] = value;
    setPrescMedicines(newMeds);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold flex items-center gap-2 text-white">
        <Stethoscope className="h-6 w-6 text-teal-400" /> Doctor Panel
      </h1>

      {msg && <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-xl border border-emerald-500/30 text-sm">{msg}</div>}

      {/* ডাক্তারের সব অ্যাপয়েন্টমেন্টের টেবিল */}
      <div className="card">
        <h2 className="font-semibold flex items-center gap-2 text-white mb-4">
          <CalendarDays className="h-5 w-5 text-teal-400" /> My Appointments
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-400">
                <th className="pb-3 px-2">Patient Name</th>
                <th className="pb-3 px-2">Date & Time</th>
                <th className="pb-3 px-2">Problem (Symptoms)</th>
                <th className="pb-3 px-2">Status</th>
                <th className="pb-3 px-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr><td colSpan="5" className="py-6 text-center text-slate-500">No appointments booked yet.</td></tr>
              ) : (
                appointments.map((a) => (
                  <tr key={a._id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="py-4 px-2 font-medium text-white capitalize">{a.patientName}</td>
                    <td className="py-4 px-2 text-slate-300">
                      <p>{a.date}</p>
                      <p className="text-xs text-slate-400">{a.time}</p>
                    </td>
                    <td className="py-4 px-2 text-slate-300 max-w-[200px] truncate">{a.symptoms || "N/A"}</td>
                    <td className="py-4 px-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        a.status === "Confirmed" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                      }`}>{a.status}</span>
                    </td>
                    <td className="py-4 px-2 text-right">
                      <button 
                        onClick={() => handleSelectPatient(a.patientId, a.patientName)}
                        className="btn-outline py-1.5 px-3 text-xs whitespace-nowrap"
                      >
                        Select & Write
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* রোগী সিলেক্ট করলে ফর্মগুলো দেখাবে */}
      {selectedPatient && (
        <div className="space-y-4 border-t border-white/10 pt-6">
          <div className="flex items-center justify-between bg-teal-500/10 border border-teal-500/20 p-4 rounded-xl">
            <h2 className="text-lg font-semibold text-teal-300">
              Writing for: <span className="text-white capitalize">{selectedPatientName}</span>
            </h2>
            <button onClick={() => setSelectedPatient("")} className="text-slate-400 hover:text-white"><X size={20}/></button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            
            {/* Add Record Form */}
            <form onSubmit={handleCreateRecord} className="card space-y-4 h-fit">
              <h2 className="font-semibold flex items-center gap-2 text-white"><FilePlus className="h-4 w-4 text-teal-400" /> Add Record</h2>
              <input required className="input" placeholder="Record Title" value={recordForm.title} onChange={(e) => setRecordForm({ ...recordForm, title: e.target.value })} />
              <select className="input" value={recordForm.type} onChange={(e) => setRecordForm({ ...recordForm, type: e.target.value })}>
                <option>Lab Report</option><option>Radiology</option><option>Cardiology</option>
              </select>
              <input required type="date" className="input" value={recordForm.date} onChange={(e) => setRecordForm({ ...recordForm, date: e.target.value })} />
              <textarea className="input" rows="2" placeholder="Details/Findings" value={recordForm.details} onChange={(e) => setRecordForm({ ...recordForm, details: e.target.value })} />
              
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-300">Upload Images (Max 5)</label>
                <div className="flex items-center gap-2 border border-white/10 bg-black/20 rounded-xl px-3 py-2">
                  <Upload className="h-4 w-4 text-slate-400" />
                  <input type="file" multiple accept="image/*" onChange={(e) => setRecordForm({ ...recordForm, files: e.target.files })} className="text-sm text-slate-300 file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-teal-500/20 file:text-teal-400 hover:file:bg-teal-500/30 w-full" />
                </div>
              </div>
              <button className="btn-primary w-full">Create Record</button>
            </form>

            {/* Add Prescription Form */}
            <form onSubmit={handleCreatePrescription} className="card space-y-4 h-fit">
              <h2 className="font-semibold flex items-center gap-2 text-white"><Pill className="h-4 w-4 text-teal-400" /> Add Prescription</h2>
              <div className="space-y-3">
                {prescMedicines.map((med, index) => (
                  <div key={index} className="flex gap-2 items-start bg-black/20 p-2 rounded-lg border border-white/5">
                    <div className="flex-1 space-y-2">
                      <input required className="input py-1.5 text-sm" placeholder="Medicine Name" value={med.name} onChange={(e) => handleMedicineChange(index, "name", e.target.value)} />
                      <div className="flex gap-2">
                        <input required className="input py-1.5 text-sm" placeholder="Dose" value={med.dose} onChange={(e) => handleMedicineChange(index, "dose", e.target.value)} />
                        <input required className="input py-1.5 text-sm" placeholder="Duration" value={med.duration} onChange={(e) => handleMedicineChange(index, "duration", e.target.value)} />
                      </div>
                    </div>
                    {prescMedicines.length > 1 && (
                      <button type="button" onClick={() => handleRemoveMedicine(index)} className="text-rose-400 hover:bg-rose-500/20 p-2 rounded-lg mt-1 transition">
                        <X size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button type="button" onClick={handleAddMedicine} className="btn-outline w-full py-2 text-sm flex items-center justify-center gap-2">+ Add Another Medicine</button>
              <button type="submit" className="btn-primary w-full">Create Prescription</button>
            </form>

            {/* Add Invoice Form */}
            <form onSubmit={handleCreateInvoice} className="card space-y-4 h-fit">
              <h2 className="font-semibold flex items-center gap-2 text-white"><CreditCard className="h-4 w-4 text-teal-400" /> Create Bill</h2>
              <input required className="input" placeholder="Description" value={invoiceForm.description} onChange={(e) => setInvoiceForm({ ...invoiceForm, description: e.target.value })} />
              <input required type="number" className="input" placeholder="Amount (৳)" value={invoiceForm.amount} onChange={(e) => setInvoiceForm({ ...invoiceForm, amount: e.target.value })} />
              <input required type="date" className="input" value={invoiceForm.date} onChange={(e) => setInvoiceForm({ ...invoiceForm, date: e.target.value })} />
              <button className="btn-primary w-full">Generate Invoice</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
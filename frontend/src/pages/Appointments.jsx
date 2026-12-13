import { useState, useEffect } from "react";
import { CalendarDays, CheckCircle2, Upload } from "lucide-react";
import { allSlots } from "../data/mock"; // ⬅️ doctors বাদ দেওয়া হয়েছে
import { useAuth } from "../context/AuthContext";

export default function Appointments() {
  const { user } = useAuth();
  const [list, setList] = useState([]);
  const [doctorsList, setDoctorsList] = useState([]); // ডাক্তারদের লিস্ট রাখার স্টেট
  
  const [form, setForm] = useState({ 
    doctor: "", 
    specialty: "", 
    date: "", 
    slot: "",
    symptoms: "" 
  });
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [dynamicBookedSlots, setDynamicBookedSlots] = useState([]);
  const [checkingSlots, setCheckingSlots] = useState(false);

  // ১. রোগীর নিজের অ্যাপয়েন্টমেন্ট লোড করা
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch("http://hms-backend-yh4s.onrender.com/api/appointments", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) setList(await res.json());
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchAppointments();
  }, [user]);

  // ২. ⬇️ ডাটাবেস থেকে ডাক্তারদের লিস্ট আনা
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("http://hms-backend-yh4s.onrender.com/api/appointments/doctors", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setDoctorsList(data);
          
          // যদি লিস্টে ডাক্তার থাকে, তবে প্রথম ডাক্তারকে ডিফল্ট সিলেক্ট করা
          if (data.length > 0) {
            setForm(prev => ({ 
              ...prev, 
              doctor: data[0].name, 
              specialty: data[0].specialty || "General" 
            }));
          }
        }
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    };
    if (user) fetchDoctors();
  }, [user]);

  // ৩. বুকড স্লট চেক করা
  useEffect(() => {
    const fetchBookedSlots = async () => {
      if (!form.date || !form.doctor) {
        setDynamicBookedSlots([]);
        return;
      }
      
      setCheckingSlots(true);
      try {
        const res = await fetch(`http://hms-backend-yh4s.onrender.com/api/appointments/booked-slots?doctor=${encodeURIComponent(form.doctor)}&date=${form.date}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setDynamicBookedSlots(data);
          if (data.includes(form.slot)) {
             setForm(prev => ({ ...prev, slot: "" }));
          }
        }
      } catch (err) {
        console.error("Error fetching slots", err);
      } finally {
        setCheckingSlots(false);
      }
    };

    fetchBookedSlots();
  }, [form.doctor, form.date, user.token]); 

  const isSlotTaken = (slot) => dynamicBookedSlots.includes(slot);

  // ৪. সাবমিট ফাংশন
  const submit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.slot || !form.doctor) return;
    
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("doctor", form.doctor);
    formData.append("specialty", form.specialty);
    formData.append("date", form.date);
    formData.append("time", form.slot);
    formData.append("symptoms", form.symptoms);
    if (file) formData.append("reportImage", file);

    try {
      const res = await fetch("http://hms-backend-yh4s.onrender.com/api/appointments", {
        method: "POST",
        headers: { Authorization: `Bearer ${user.token}` }, 
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to book");
      
      const newAppt = await res.json();
      setList([newAppt, ...list]);
      setSuccess(`Appointment booked with ${form.doctor}`);
      setForm({ 
        doctor: doctorsList[0]?.name || "", 
        specialty: doctorsList[0]?.specialty || "", 
        date: "", slot: "", symptoms: "" 
      });
      setFile(null);
      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      setError("Could not book appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ৫. ডাক্তার পরিবর্তনের ফাংশন
  const handleDoctorChange = (e) => {
    const selectedDoc = doctorsList.find(d => d.name === e.target.value);
    if (selectedDoc) {
      setForm({ ...form, doctor: selectedDoc.name, specialty: selectedDoc.specialty || "General" });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">Appointments</h1>

      {success && <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-xl text-sm">{success}</div>}
      {error && <div className="bg-rose-500/20 text-rose-400 p-3 rounded-xl text-sm">{error}</div>}

      <div className="grid gap-4 lg:grid-cols-3">
        <form onSubmit={submit} className="card space-y-4 lg:col-span-1">
          <h2 className="font-semibold text-white">Book New Appointment</h2>
          
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">Doctor</label>
            <select className="input" value={form.doctor} onChange={handleDoctorChange}>
              {doctorsList.length === 0 ? (
                <option value="">No doctors available</option>
              ) : (
                doctorsList.map((d) => (
                  <option key={d._id} value={d.name}>{d.name} — {d.specialty || "General"}</option>
                ))
              )}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">Date</label>
            <input type="date" className="input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">Describe Your Problem</label>
            <textarea 
              className="input" 
              rows="2" 
              placeholder="E.g., Fever, headache for 3 days..."
              value={form.symptoms} 
              onChange={(e) => setForm({ ...form, symptoms: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">Upload Previous Report (Optional)</label>
            <div className="flex items-center gap-2 border border-white/10 bg-black/20 rounded-xl px-3 py-2">
              <Upload className="h-4 w-4 text-slate-400" />
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                className="text-sm text-slate-300 file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-teal-500/20 file:text-teal-400 hover:file:bg-teal-500/30 w-full"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-slate-300">Available Slots</label>
              {checkingSlots && <span className="text-xs text-teal-400 animate-pulse">Checking...</span>}
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              {allSlots.map((slot) => {
                const taken = isSlotTaken(slot);
                const selected = form.slot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={taken || checkingSlots}
                    onClick={() => setForm({ ...form, slot })}
                    className={`rounded-lg border px-2 py-2 text-xs font-medium transition ${
                      taken ? "cursor-not-allowed border-white/5 bg-white/5 text-slate-600 line-through"
                        : selected ? "border-teal-500 bg-teal-500/20 text-teal-300"
                        : "border-white/10 text-slate-300 hover:border-teal-500/50"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full" disabled={!form.date || !form.slot || loading || checkingSlots || doctorsList.length === 0}>
            {loading ? "Booking..." : "Confirm Appointment"}
          </button>
        </form>

        <div className="card lg:col-span-2">
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-teal-400" />
            <h2 className="font-semibold text-white">My Appointments</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-slate-400">
                  <th className="pb-2">Doctor</th>
                  <th className="pb-2">Date & Time</th>
                  <th className="pb-2">Problem</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr><td colSpan="4" className="text-center py-6 text-slate-500">No appointments found.</td></tr>
                ) : (
                  list.map((a) => (
                    <tr key={a._id} className="border-b border-white/5">
                      <td className="py-3">
                        <p className="font-medium text-white">{a.doctor}</p>
                        <p className="text-xs text-slate-400">{a.specialty}</p>
                      </td>
                      <td className="py-3 text-slate-300">
                        <p>{a.date}</p>
                        <p className="text-xs text-slate-400">{a.time}</p>
                      </td>
                      <td className="py-3 text-slate-400 text-xs max-w-[150px] truncate">
                        {a.symptoms || "N/A"}
                      </td>
                      <td className="py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          a.status === "Confirmed" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                        }`}>{a.status}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from "react";// Developed by Hasan Jakariya

import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  
  // স্টেট ভেরিয়েবল
  const [apptCount, setApptCount] = useState(0);
  const [recordCount, setRecordCount] = useState(0);
  const [prescriptionCount, setPrescriptionCount] = useState(0);
  const [pendingBillAmount, setPendingBillAmount] = useState(0);
  const [recentAppts, setRecentAppts] = useState([]);

  // ডাটাবেস থেকে সব স্ট্যাটস লোড করা
  useEffect(() => {
    const fetchAllStats = async () => {
      try {
        const headers = { Authorization: `Bearer ${user.token}` };

        // ১. অ্যাপয়েন্টমেন্ট
        const apptRes = await fetch("https://hms-backend-yh4s.onrender.com/api/appointments", { headers });
        if (apptRes.ok) {
          const apptData = await apptRes.json();
          setApptCount(apptData.length);
          setRecentAppts(apptData.slice(0, 3)); // সর্বোচ্চ ৩টি দেখাবে
        }

        // ২. মেডিকেল রেকর্ডস
        const recRes = await fetch("https://hms-backend-yh4s.onrender.com/api/records", { headers });
        if (recRes.ok) {
          const recData = await recRes.json();
          setRecordCount(recData.length);
        }

        // ৩. প্রেসক্রিপশন
        const prescRes = await fetch("https://hms-backend-yh4s.onrender.com/api/prescriptions", { headers });
        if (prescRes.ok) {
          const prescData = await prescRes.json();
          setPrescriptionCount(prescData.length);
        }

        // ৪. পেন্ডিং বিল (Unpaid Invoices)
        const invRes = await fetch("https://hms-backend-yh4s.onrender.com/api/invoices", { headers });
        if (invRes.ok) {
          const invData = await invRes.json();
          // শুধু Unpaid বিলগুলোর টাকা যোগ করা হচ্ছে
          const pending = invData
            .filter((inv) => inv.status === "Unpaid")
            .reduce((sum, inv) => sum + inv.amount, 0);
          setPendingBillAmount(pending);
        }

      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };
    
    if (user) fetchAllStats();
  }, [user]);

  // কার্ডের ডাইনামিক ডেটা
  const dashboardStats = [
    { label: "Upcoming Appointments", value: apptCount, icon: "calendar", trend: "+12.5%" },
    { label: "Medical Records", value: recordCount, icon: "file", trend: "+8.3%" },
    { label: "Active Prescriptions", value: prescriptionCount, icon: "pill", trend: "+3.1%" },
    { label: "Pending Bills", value: `৳ ${pendingBillAmount.toLocaleString()}`, icon: "card", trend: "-2.4%" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white capitalize">Hello, {user?.name} 👋</h1>
        <p className="text-sm text-slate-400">Here's a quick overview of your health profile.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 text-lg font-semibold text-white">Recent Appointments</h2>
          <ul className="space-y-3">
            {recentAppts.length === 0 ? (
              <p className="text-sm text-slate-400">No upcoming appointments.</p>
            ) : (
              recentAppts.map((a) => (
                <li key={a._id} className="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 p-3">
                  <div>
                    <p className="text-sm font-medium text-white">{a.doctor}</p>
                    <p className="text-xs text-slate-400">{a.specialty} · {a.date} · {a.time}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    a.status === "Confirmed" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                  }`}>{a.status}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="card">
          <h2 className="mb-4 text-lg font-semibold text-white">Health Tips</h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2">💧 Drink at least 8 glasses of water daily.</li>
            <li className="flex items-center gap-2">🚶 Walk 30 minutes a day to improve heart health.</li>
            <li className="flex items-center gap-2">😴 Aim for 7–8 hours of sleep each night.</li>
            <li className="flex items-center gap-2">🥗 Include more fiber-rich vegetables in your meals.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
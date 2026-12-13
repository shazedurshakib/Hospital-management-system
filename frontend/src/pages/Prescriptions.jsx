import { useState, useEffect } from "react";// Developed by Mashruba Mahbub
import { Pill, FileText } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Prescriptions() {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const res = await fetch("https://hms-backend-yh4s.onrender.com/api/prescriptions", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setPrescriptions(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchPrescriptions();
  }, [user]);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">Prescriptions</h1>

      <div className="space-y-4">
        {prescriptions.length === 0 ? (
          <div className="card text-center py-8 text-slate-400">
            No prescriptions found.
          </div>
        ) : (
          prescriptions.map((p) => (
            <div key={p._id} className="card">
              {/* প্রেসক্রিপশনের হেডার */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-500/10 text-teal-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Prescribed By</p>
                    <p className="font-semibold text-white capitalize">{p.doctor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-400">Date</p>
                  <p className="font-medium text-slate-300">
                    {new Date(p.createdAt).toLocaleDateString("en-BD", {
                      timeZone: "Asia/Dhaka",
                      dateStyle: "medium",
                    })}
                  </p>
                </div>
              </div>

              {/* ঔষধের তালিকা */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="text-xs uppercase tracking-wide text-slate-500">
                      <th className="pb-2 font-medium">Medicine</th>
                      <th className="pb-2 font-medium">Dosage</th>
                      <th className="pb-2 font-medium">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* ⬇️ এখানে medicines অ্যারে ম্যাপ করা হচ্ছে */}
                    {p.medicines && p.medicines.length > 0 ? (
                      p.medicines.map((med, index) => (
                        <tr key={index} className="border-t border-white/5">
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <Pill className="h-4 w-4 text-teal-400" />
                              <span className="font-medium text-white">{med.name}</span>
                            </div>
                          </td>
                          <td className="py-3 text-slate-300">{med.dose}</td>
                          <td className="py-3 text-slate-300">{med.duration}</td>
                        </tr>
                      ))
                    ) : (
                      // পুরোনো ডেটার জন্য ফলব্যাক (যদি কোনো ডেটা আগের ফরম্যাটে থাকে)
                      <tr className="border-t border-white/5">
                        <td className="py-3 flex items-center gap-2">
                          <Pill className="h-4 w-4 text-teal-400" />
                          <span className="font-medium text-white">{p.medicine}</span>
                        </td>
                        <td className="py-3 text-slate-300">{p.dose}</td>
                        <td className="py-3 text-slate-300">{p.duration}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
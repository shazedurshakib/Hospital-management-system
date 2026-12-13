import { useState, useEffect } from "react";
import { Activity, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function NursePanel() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const fetchPatients = async () => {
      const res = await fetch("https://hms-backend-yh4s.onrender.com/api/admin/patients", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) setPatients(await res.json());
    };
    fetchPatients();
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold flex items-center gap-2 text-white">
        <Activity className="h-6 w-6 text-yellow-400" /> Nurse Dashboard
      </h1>
      <div className="card">
        <h2 className="text-lg font-semibold text-white mb-4">Patient List</h2>
        <ul className="space-y-3">
          {patients.map((p) => (
            <li key={p._id} className="flex justify-between items-center bg-black/20 p-3 rounded-lg border border-white/5">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-slate-400" />
                <span className="text-white capitalize">{p.name}</span>
              </div>
              <button className="btn-outline py-1 text-xs">Update Vitals</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
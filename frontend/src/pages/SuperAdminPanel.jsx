import { useState, useEffect } from "react";
import { ShieldPlus, UserPlus, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function SuperAdminPanel() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("doctor"); 
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const API_BASE_URL = "https://hms-backend-yh4s.onrender.com"; 

  const [form, setForm] = useState({ name: "", email: "", password: "", role: "doctor", specialty: "" });

  const fetchUsers = async (role) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/users?role=${role}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      
      if (res.ok) {
        setUsersList(await res.json());
      } else {
        console.error("Failed to fetch users:", res.status);
        setUsersList([]); // খালি করে দেওয়া হলো
      }
    } catch (err) {
      console.error("Network error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(activeTab);
  }, [activeTab]);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setMsg("");
    setIsError(false);
    setLoading(true);
    
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ ...form, role: activeTab }), 
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setMsg(`${activeTab.toUpperCase()} created successfully!`);
        setForm({ name: "", email: "", password: "", role: activeTab, specialty: "" }); 
        fetchUsers(activeTab); 
      } else {
        setIsError(true);
        setMsg(data.message || "Failed to create user. Email might already exist.");
      }
    } catch (err) {
      console.error("CREATE USER ERROR:", err);
      setIsError(true);
      setMsg("Network Error: Server might be waking up. Please wait 1 minute and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) fetchUsers(activeTab);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold flex items-center gap-2 text-white">
        <ShieldPlus className="h-6 w-6 text-rose-500" /> Super Admin Dashboard
      </h1>

      {/* ⬇️ এরর বা সাকসেস মেসেজ সুন্দরভাবে দেখানোর ব্যবস্থা ⬇️ */}
      {msg && (
        <div className={`p-3 rounded-xl border text-sm ${isError ? "bg-rose-500/20 text-rose-400 border-rose-500/30" : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"}`}>
          {msg}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <form onSubmit={handleCreateUser} className="card space-y-4 h-fit">
          <h2 className="font-semibold flex items-center gap-2 text-white">
            <UserPlus className="h-4 w-4 text-teal-400" /> Add New {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h2>
          <input required className="input" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="email" className="input" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input required type="password" className="input" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          
          {activeTab === "doctor" && (
            <input required className="input" placeholder="Specialty (e.g., Cardiology)" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} />
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <div className="card md:col-span-2">
          <div className="flex gap-2 border-b border-white/10 pb-4 mb-4">
            {["doctor", "nurse", "patient"].map((role) => (
              <button
                key={role}
                onClick={() => setActiveTab(role)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                  activeTab === role ? "bg-teal-500/20 text-teal-300 border border-teal-500/30" : "text-slate-400 hover:text-white"
                }`}
              >
                {role}s
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-400">
                  <th className="pb-3 px-2">Name</th>
                  <th className="pb-3 px-2">Email</th>
                  {activeTab === "doctor" && <th className="pb-3 px-2">Specialty</th>}
                  <th className="pb-3 px-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading && usersList.length === 0 ? (
                  <tr><td colSpan="4" className="text-center py-4 text-slate-500">Loading...</td></tr>
                ) : usersList.length === 0 ? (
                  <tr><td colSpan="4" className="text-center py-4 text-slate-500">No {activeTab}s found.</td></tr>
                ) : (
                  usersList.map((u) => (
                    <tr key={u._id} className="border-b border-white/5">
                      <td className="py-3 px-2 text-white capitalize">{u.name}</td>
                      <td className="py-3 px-2 text-slate-400">{u.email}</td>
                      {activeTab === "doctor" && <td className="py-3 px-2 text-slate-400 capitalize">{u.specialty || "N/A"}</td>}
                      <td className="py-3 px-2 text-right">
                        <button onClick={() => handleDeleteUser(u._id)} className="text-rose-400 hover:bg-rose-500/20 p-2 rounded-lg transition">
                          <Trash2 size={16} />
                        </button>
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
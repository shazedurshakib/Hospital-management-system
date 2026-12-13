import { useState } from "react";// Developed by Hasan Jakariya
import { Link, useNavigate } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("patient@hms.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(""); 
    setLoading(true);
    try {
      await login(email, password);
      navigate("/app");
    } catch (err) { 
      setError(err.message); 
    } finally {
      setLoading(false);
    }
  };

  return (
    // ব্যাকগ্রাউন্ড গ্রেডিয়েন্ট সরিয়ে দেওয়া হয়েছে, যাতে index.css এর ডার্ক থিম কাজ করে
    <div className="grid min-h-screen place-items-center p-4">
      <div className="w-full max-w-md">
        
        {/* লোগো */}
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 text-2xl font-bold text-white">
          <HeartPulse className="h-8 w-8 text-teal-400" /> MediCare HMS
        </Link>

        {/* গ্লাস ইফেক্ট ফর্ম */}
        <form onSubmit={onSubmit} className="card space-y-5 p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
            <p className="text-sm text-slate-400 mt-1">Login to your patient portal</p>
          </div>

          {error && (
            <p className="rounded-lg bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-sm text-rose-400 text-center">
              {error}
            </p>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Email</label>
            <input 
              className="input" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
            <input 
              className="input" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              minLength={6} 
            />
          </div>

          <button className="btn-primary w-full py-3 mt-2" disabled={loading}>
            {loading ? "Logging in…" : "Login"}
          </button>

          <p className="text-center text-sm text-slate-400 mt-4">
            No account? <Link to="/register" className="font-medium text-teal-400 hover:text-teal-300 transition">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
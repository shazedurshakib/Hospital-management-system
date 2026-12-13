import { useState } from "react";// Developed by Hasan Jakariya
import { Link, useNavigate } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/app");
    } catch (err) { setError(err.message); }
    setLoading(false);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-primary-50 to-white p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2 font-semibold text-primary-700">
          <HeartPulse className="h-6 w-6" /> MediCare HMS
        </Link>
        <form onSubmit={onSubmit} className="card space-y-4">
          <div>
            <h1 className="text-xl font-semibold">Create your account</h1>
            <p className="text-sm text-slate-500">Register as a new patient</p>
          </div>
          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}
          <input className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Password (min 6 chars)" minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? "Creating…" : "Register"}
          </button>
          <p className="text-center text-sm text-slate-600">
            Already have an account? <Link to="/login" className="font-medium text-primary-600">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
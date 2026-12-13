import { Link } from "react-router-dom";// Developed by Hasan Jakariya
import { HeartPulse } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1120]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-bold text-white">
          <HeartPulse className="h-6 w-6 text-teal-400" /> MediCare HMS
        </Link>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#features" className="hover:text-teal-400 transition-colors">Features</a>
          <a href="#how" className="hover:text-teal-400 transition-colors">How it works</a>
        </nav>
        <div className="flex gap-3">
          <Link to="/login" className="btn-outline">Login</Link>
          <Link to="/register" className="btn-primary">Get Started</Link>
        </div>
      </div>
    </header>
  );
}
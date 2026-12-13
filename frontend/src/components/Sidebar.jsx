import { NavLink, useNavigate } from "react-router-dom";// Developed by Hasan Jakariya
import { LayoutDashboard, CalendarDays, FileText, Pill, CreditCard, LogOut, HeartPulse, ShieldPlus, Stethoscope, Activity, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ isOpen, setIsOpen }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/"); };

  const navClass = ({ isActive }) => 
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
      isActive 
        ? "bg-teal-500/20 text-teal-300 border border-teal-500/30" 
        : "text-slate-400 hover:bg-white/5 hover:text-white"
    }`;

  // মোবাইলে মেনুতে ক্লিক করলে সাইডবার বন্ধ হয়ে যাবে
  const handleNavClick = () => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* ⬇️ মোবাইলের জন্য ব্যাকড্রপ (কালো ওভারলে) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ⬇️ সাইডবার */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 border-r border-white/10 bg-[#0B1120] p-4 flex flex-col transition-transform duration-300 md:relative md:bg-[#0B1120]/80 md:backdrop-blur-xl md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        
        <div className="mb-8 flex items-center justify-between px-2 text-xl font-bold text-white">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-7 w-7 text-teal-400" /> MediCare
          </div>
          {/* ⬇️ মোবাইলে সাইডবার বন্ধ করার বাটন */}
          <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="flex-1 space-y-2 overflow-y-auto">
          
          {/* 🟢 ১. Patient Menu */}
          {user?.role === "patient" && (
            <>
              <NavLink to="/app" end className={navClass} onClick={handleNavClick}><LayoutDashboard className="h-4 w-4" /> Dashboard</NavLink>
              <NavLink to="/app/appointments" className={navClass} onClick={handleNavClick}><CalendarDays className="h-4 w-4" /> Appointments</NavLink>
              <NavLink to="/app/records" className={navClass} onClick={handleNavClick}><FileText className="h-4 w-4" /> Medical Records</NavLink>
              <NavLink to="/app/prescriptions" className={navClass} onClick={handleNavClick}><Pill className="h-4 w-4" /> Prescriptions</NavLink>
              <NavLink to="/app/billing" className={navClass} onClick={handleNavClick}><CreditCard className="h-4 w-4" /> Billing</NavLink>
            </>
          )}

          {/* 🔵 ২. Doctor Menu */}
          {user?.role === "doctor" && (
            <NavLink to="/app/doctor" className={navClass} onClick={handleNavClick}><Stethoscope className="h-4 w-4" /> Doctor Panel</NavLink>
          )}

          {/* 🟡 ৩. Nurse Menu */}
          {user?.role === "nurse" && (
            <NavLink to="/app/nurse" className={navClass} onClick={handleNavClick}><Activity className="h-4 w-4" /> Nurse Panel</NavLink>
          )}

          {/* 🔴 ৪. Super Admin Menu */}
          {user?.role === "admin" && (
            <NavLink to="/app/admin" className={navClass} onClick={handleNavClick}><ShieldPlus className="h-4 w-4" /> Admin Panel</NavLink>
          )}

        </nav>
        
        <button onClick={handleLogout} className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </aside>
    </>
  );
}
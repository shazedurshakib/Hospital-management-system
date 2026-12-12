import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { Bell, Search, Menu } from "lucide-react"; // ⬅️ Menu আইকন যুক্ত করা হলো

export default function DashboardLayout() {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // ⬅️ মোবাইল সাইডবার স্টেট

  return (
    <div className="flex min-h-screen">
      {/* সাইডবার কম্পোনেন্টে স্টেট পাস করা হলো */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-white/10 bg-[#0B1120]/50 backdrop-blur-lg px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            {/* ⬇️ মোবাইলের জন্য হ্যামবার্গার মেনু বাটন */}
            <button 
              onClick={() => setIsSidebarOpen(true)} 
              className="md:hidden text-slate-300 hover:text-white"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* সার্চ বার */}
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-1.5 focus-within:border-teal-500/50 transition-colors">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                placeholder="Search records, doctors…"
                className="w-32 bg-transparent text-sm text-white outline-none placeholder-slate-500 sm:w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              <Bell className="h-4 w-4 text-slate-300" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
            </button>
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-r from-teal-400 to-blue-500 text-sm font-semibold text-white">
                {user?.name?.[0]?.toUpperCase() ?? "P"}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium capitalize text-white">{user?.name}</p>
                <p className="text-xs text-slate-400">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
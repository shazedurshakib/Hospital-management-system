import { CalendarDays, FileText, Pill, CreditCard, ArrowUpRight } from "lucide-react";

const icons = { calendar: CalendarDays, file: FileText, pill: Pill, card: CreditCard };

export default function StatCard({ label, value, icon = "calendar", trend = "+5.0%" }) {
  const Icon = icons[icon];
  
  return (
    <div className="card flex flex-col justify-between group hover:bg-white/10 transition duration-300">
      {/* ওপরের অংশ: লেবেল এবং আইকন */}
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-500/10 text-teal-400 group-hover:bg-teal-500/20 transition">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {/* নিচের অংশ: ভ্যালু এবং ট্রেন্ড */}
      <div>
        <p className="text-3xl font-bold text-white mb-2">{value}</p>
        <p className="flex items-center gap-1 text-xs font-medium text-emerald-400">
          <ArrowUpRight className="h-3 w-3" /> {trend} 
          <span className="text-slate-500 ml-1">vs last month</span>
        </p>
      </div>
    </div>
  );
}
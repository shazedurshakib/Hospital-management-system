import { Link } from "react-router-dom";// Developed by Hasan Jakariya
import Navbar from "../components/Navbar";
import { ShieldCheck, Clock, Smartphone, Layers, ArrowRight } from "lucide-react";

const features = [
  { icon: Clock, title: "24/7 Access", desc: "Book appointments and view records anytime, anywhere." },
  { icon: ShieldCheck, title: "HIPAA Compliant", desc: "JWT-authenticated, encrypted data at rest and in transit." },
  { icon: Smartphone, title: "Fully Responsive", desc: "Seamless experience across mobile, tablet, and desktop." },
  { icon: Layers, title: "Scalable Architecture", desc: "Modular design that grows with the hospital." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <span className="inline-block rounded-full bg-teal-500/10 border border-teal-500/20 px-4 py-1.5 text-xs font-medium text-teal-300">
          🏥 Hospital Management System
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
          Modern care, <span className="text-teal-400">simplified.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Bridge the gap between healthcare providers and patients. Digitized medical
          records, real-time appointment scheduling, and automated billing — all in one place.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link to="/register" className="btn-primary text-base px-6 py-3">
            Get Started <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/login" className="btn-outline text-base px-6 py-3">Login</Link>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card text-left hover:bg-white/10 transition">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal-500/10 text-teal-400 mb-4">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-white text-lg">{title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/20 py-8 text-center text-sm text-slate-400 backdrop-blur-md">
        © 2025 MediCare HMS · Built with React + Vite
      </footer>
    </div>
  );
}
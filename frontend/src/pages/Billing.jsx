import { useState, useEffect, useRef } from "react";// Developed by Mashruba Mahbub
import { CreditCard, Download, X, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useSearchParams } from "react-router-dom";
import html2pdf from "html2pdf.js";

export default function Billing() {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null); 
  const [receiptInvoice, setReceiptInvoice] = useState(null); 
  const [isPaying, setIsPaying] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams(); 

  const receiptRef = useRef();

  // পেমেন্ট রিডাইরেক্ট থেকে আসা স্ট্যাটাস চেক করা
  useEffect(() => {
    const status = searchParams.get("status");
    if (status === "success") {
      setSuccess("Payment successful via SSLCommerz!");
      fetchInvoices();
      setSearchParams({}); 
      setTimeout(() => setSuccess(""), 5000);
    } else if (status === "failed" || status === "cancelled") {
      setError("Payment failed or cancelled. Please try again.");
      setSearchParams({});
      setTimeout(() => setError(""), 5000);
    }
  }, [searchParams]);

  const formatBdTime = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString("en-BD", { timeZone: "Asia/Dhaka", dateStyle: "medium", timeStyle: "short" });
  };

  const fetchInvoices = async () => {
    try {
      const res = await fetch("https://hms-backend-yh4s.onrender.com/api/invoices", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) setInvoices(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) fetchInvoices();
  }, [user]);

  // SSLCommerz পেমেন্ট শুরু করার ফাংশন
  const handleSSLCommerzPayment = async () => {
    setIsPaying(true);
    setError(""); // আগের এরর মুছে ফেলা
    try {
      const res = await fetch("https://hms-backend-yh4s.onrender.com/api/payment/init", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}` 
        },
        body: JSON.stringify({ invoiceId: selectedInvoice._id }),
      });
      
      const data = await res.json();
      
      if (res.ok && data.url) {
        window.location.href = data.url; // SSLCommerz গেটওয়েতে রিডাইরেক্ট
      } else {
        // ⬇️ ব্যাকএন্ড থেকে আসা আসল এরর মেসেজটি দেখাবে
        setError(data.message || "Failed to initiate payment. Check terminal for details.");
      }
    } catch (err) {
      console.error(err);
      setError("Payment error. Please try again.");
    } finally {
      setIsPaying(false);
    }
  };

  const downloadPDF = () => {
    const element = receiptRef.current;
    const opt = {
      margin:       0.5,
      filename:     `Receipt_${receiptInvoice._id}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const total = invoices.reduce((s, i) => s + i.amount, 0);
  const unpaid = invoices.filter((i) => i.status === "Unpaid").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">Billing & Payments</h1>

      {/* সাকসেস মেসেজ */}
      {success && (
        <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-xl border border-emerald-500/30 text-sm flex items-center gap-2">
          <CheckCircle2 size={16} /> {success}
        </div>
      )}

      {/* এরর মেসেজ */}
      {error && (
        <div className="bg-rose-500/20 text-rose-400 p-3 rounded-xl border border-rose-500/30 text-sm flex items-center gap-2">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card">
          <p className="text-sm text-slate-400">Total Billed</p>
          <p className="text-2xl font-semibold text-white">৳ {total.toLocaleString()}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-400">Unpaid</p>
          <p className="text-2xl font-semibold text-rose-400">৳ {unpaid.toLocaleString()}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-400">Paid</p>
          <p className="text-2xl font-semibold text-emerald-400">৳ {(total - unpaid).toLocaleString()}</p>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-400">
              <th className="pb-3 px-2">Description</th>
              <th className="pb-3 px-2">Date</th>
              <th className="pb-3 px-2">Amount</th>
              <th className="pb-3 px-2">Status</th>
              <th className="pb-3 px-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 ? (
              <tr><td colSpan="5" className="py-6 text-center text-slate-500">No invoices found.</td></tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv._id} className="border-b border-white/5">
                  <td className="py-4 px-2 font-medium text-white">{inv.description}</td>
                  <td className="py-4 px-2 text-slate-400">{formatBdTime(inv.date)}</td>
                  <td className="py-4 px-2 text-white">৳ {inv.amount.toLocaleString()}</td>
                  <td className="py-4 px-2">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      inv.status === "Paid" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                    }`}>{inv.status}</span>
                  </td>
                  <td className="py-4 px-2 text-right">
                    {inv.status === "Unpaid" ? (
                      <button 
                        onClick={() => setSelectedInvoice(inv)}
                        className="bg-teal-600 hover:bg-teal-500 text-white px-4 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ml-auto"
                      >
                        <CreditCard size={14} /> Pay Now
                      </button>
                    ) : (
                      <button 
                        onClick={() => setReceiptInvoice(inv)}
                        className="btn-outline py-1.5 text-xs ml-auto flex items-center gap-1"
                      >
                        <Download className="h-3.5 w-3.5" /> Receipt
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* SSLCommerz Payment Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
            <div className="bg-teal-600 p-4 flex justify-between items-center text-white">
              <div className="text-xl font-bold italic tracking-wider">SSLCommerz</div>
              <button onClick={() => setSelectedInvoice(null)} className="hover:bg-white/20 p-1 rounded-full transition"><X size={20} /></button>
            </div>
            <div className="p-6 text-center text-slate-800">
              <p className="text-sm text-slate-500 mb-1">Paying for</p>
              <p className="font-semibold text-lg">{selectedInvoice.description}</p>
              <p className="text-3xl font-bold mt-4 mb-6">৳ {selectedInvoice.amount}</p>
              
              <p className="text-xs text-slate-500 mb-6">You will be redirected to the secure payment gateway to complete your transaction.</p>

              {/* মডালের ভেতরেও এরর দেখানোর ব্যবস্থা */}
              {error && <p className="text-xs text-rose-500 mb-4">{error}</p>}

              <button 
                onClick={handleSSLCommerzPayment} 
                disabled={isPaying}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
              >
                {isPaying ? "Redirecting..." : "Pay with SSLCommerz"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {receiptInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div ref={receiptRef} className="p-8 text-slate-800 bg-white">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-teal-600">MediCare HMS</h2>
                <p className="text-sm text-slate-500">Payment Receipt</p>
              </div>

              <div className="border-t border-b border-slate-200 py-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Patient Name:</span> 
                  <span className="font-semibold">{user.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Invoice ID:</span> 
                  <span className="font-mono text-xs">{receiptInvoice._id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Description:</span> 
                  <span className="font-semibold">{receiptInvoice.description}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Date:</span> 
                  <span>{formatBdTime(receiptInvoice.date)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-6 font-bold text-lg">
                <span>Total Paid:</span>
                <span className="text-teal-600">৳ {receiptInvoice.amount.toLocaleString()}</span>
              </div>

              <p className="text-center text-xs text-slate-400 mt-4">
                Thank you for choosing MediCare. Get well soon!
              </p>
            </div>

            <div className="p-4 bg-slate-50 flex gap-3">
              <button onClick={() => setReceiptInvoice(null)} className="flex-1 py-2.5 bg-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-300 transition">
                Close
              </button>
              <button onClick={downloadPDF} className="flex-1 py-2.5 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 transition flex items-center justify-center gap-2">
                <Download size={16} /> Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
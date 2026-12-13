import { useState, useEffect, useRef } from "react";// Developed by Mashruba Mahbub
import { FileText, Download, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import html2pdf from "html2pdf.js"; 

export default function Records() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null); 
  const reportRef = useRef(); 

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await fetch("https://hms-backend-yh4s.onrender.com/api/records", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setRecords(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchRecords();
  }, [user]);

  // PDF ডাউনলোড ফাংশন (ছবি রেন্ডার করার জন্য useCORS যুক্ত করা হলো)
  const downloadPDF = () => {
    const element = reportRef.current;
    const opt = {
      margin:       0.5,
      filename:     `Medical_Report_${selectedRecord.title}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, allowTaint: true }, // ⬅️ useCORS যুক্ত করা হলো
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">Medical Records</h1>
      
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {records.length === 0 ? (
          <p className="text-slate-400">No records found.</p>
        ) : (
          records.map((r) => (
            <div key={r._id} className="card flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-500/10 text-teal-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-slate-300">{r.type}</span>
                </div>
                <h3 className="font-semibold text-white text-lg">{r.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{r.doctor} · {r.date}</p>
              </div>
              
              <button 
                onClick={() => setSelectedRecord(r)}
                className="btn-outline mt-5 w-full text-xs flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" /> View & Download
              </button>
            </div>
          ))
        )}
      </div>

      {/* ⬇️ রিপোর্ট প্রিভিউ ও ডাউনলোড মডাল ⬇️ */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* স্ক্রলযোগ্য এরিয়া (যেটি PDF হবে) */}
            <div className="overflow-y-auto">
              <div ref={reportRef} className="p-8 text-slate-800 bg-white">
                
                {/* হেডার */}
                <div className="text-center border-b-2 border-teal-600 pb-4 mb-6">
                  <h1 className="text-2xl font-bold text-teal-700">MediCare HMS</h1>
                  <p className="text-sm text-slate-500 uppercase tracking-widest">Official Medical Report</p>
                </div>

                {/* রোগীর তথ্য */}
                <div className="grid grid-cols-2 gap-4 text-sm mb-6 bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div>
                    <p className="text-slate-500 text-xs">Patient Name</p>
                    <p className="font-semibold text-base capitalize">{user.name}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Date</p>
                    <p className="font-semibold text-base">{selectedRecord.date}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Report Type</p>
                    <p className="font-semibold">{selectedRecord.type}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Prescribed By</p>
                    <p className="font-semibold capitalize">{selectedRecord.doctor}</p>
                  </div>
                </div>

                {/* রিপোর্টের মূল কন্টেন্ট */}
                <div className="mb-8">
                  <h2 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
                    Test: {selectedRecord.title}
                  </h2>
                  
                  {/* ⬇️ আসল Details/FIndings দেখানো হচ্ছে ⬇️ */}
                  <div className="space-y-3 text-sm text-slate-700">
                    <p className="font-bold">Findings / Details:</p>
                    <p className="text-justify leading-relaxed whitespace-pre-wrap">
                      {selectedRecord.details || "No specific details provided for this report."}
                    </p>
                  </div>

                  {/* ⬇️ একাধিক ছবি দেখানোর সেকশন ⬇️ */}
                  {selectedRecord.images && selectedRecord.images.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <p className="font-bold mb-3 text-sm">Attached Reports / Images:</p>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedRecord.images.map((img, idx) => (
                          <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden">
                            <img 
                              src={`https://hms-backend-yh4s.onrender.com${img}`} 
                              alt="Report" 
                              crossOrigin="anonymous"
                              className="w-full h-auto object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* ফুটার সিগনেচার */}
                <div className="mt-12 pt-6 border-t border-slate-200 flex justify-between items-end">
                  <div className="text-xs text-slate-400">
                    <p>Generated automatically by</p>
                    <p className="font-semibold text-slate-600">MediCare System</p>
                  </div>
                  <div className="text-center">
                    <p className="font-serif italic text-lg text-slate-700 border-b border-slate-400 pb-1 px-4">
                      {selectedRecord.doctor}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Doctor's Signature</p>
                  </div>
                </div>

              </div>
            </div>

            {/* বাটনসমূহ (যা PDF-এ আসবে না) */}
            <div className="p-4 bg-slate-100 flex gap-3 border-t border-slate-200 shrink-0">
              <button 
                onClick={() => setSelectedRecord(null)} 
                className="flex-1 py-2.5 bg-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-400 transition"
              >
                Close
              </button>
              <button 
                onClick={downloadPDF} 
                className="flex-1 py-2.5 bg-teal-600 text-white rounded-xl font-medium hover:bg-teal-700 transition flex items-center justify-center gap-2 shadow-lg"
              >
                <Download size={18} /> Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
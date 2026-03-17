import { Download, FileText, Eye, Search, Filter } from "lucide-react";

const invoices = [
  { id: "LH-20260317-001", date: "Mar 17, 2026", items: "React Masterclass, TypeScript Patterns", amount: 80.98, status: "paid" },
  { id: "LH-20260228-012", date: "Feb 28, 2026", items: "UI/UX Design Fundamentals", amount: 29.99, status: "paid" },
  { id: "LH-20260215-008", date: "Feb 15, 2026", items: "Python for Data Science", amount: 49.99, status: "paid" },
  { id: "LH-20260201-003", date: "Feb 1, 2026", items: "Pro Subscription (Monthly)", amount: 19.99, status: "paid" },
  { id: "LH-20260115-019", date: "Jan 15, 2026", items: "JavaScript Deep Dive", amount: 39.99, status: "refunded" },
  { id: "LH-20260101-005", date: "Jan 1, 2026", items: "Pro Subscription (Monthly)", amount: 19.99, status: "paid" },
];

export default function InvoiceHistory() {
  return (
    <div className="p-8 font-['Poppins',sans-serif]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[26px] text-[#242730]" style={{ fontWeight: 700 }}>Invoice History</h1>
          <p className="text-[#959ba5] text-[14px]">View and download your payment receipts</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center bg-white rounded-xl px-4 py-2.5 w-[250px]" style={{ boxShadow: "0 2px 12px rgba(63,39,102,0.06)" }}>
            <Search className="w-4 h-4 text-[#959ba5] mr-2" />
            <input placeholder="Search invoices..." className="flex-1 bg-transparent outline-none text-[14px] text-[#242730] placeholder:text-[#959ba5] font-['Poppins',sans-serif]" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[#242730] text-[14px] bg-white transition hover:bg-black/5" style={{ boxShadow: "0 2px 12px rgba(63,39,102,0.06)", fontWeight: 500 }}>
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        {[
          { label: "Total Spent", value: `$${invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0).toFixed(2)}`, color: "linear-gradient(135deg, #c4b5fd, #8b5cf6)" },
          { label: "Invoices", value: invoices.length.toString(), color: "linear-gradient(135deg, #93c5fd, #3b82f6)" },
          { label: "Refunded", value: `$${invoices.filter((i) => i.status === "refunded").reduce((s, i) => s + i.amount, 0).toFixed(2)}`, color: "linear-gradient(135deg, #fcd34d, #f59e0b)" },
        ].map((card, i) => (
          <div key={i} className="rounded-[24px] p-5" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
            <p className="text-[#959ba5] text-[13px] mb-2">{card.label}</p>
            <p className="text-[#242730] text-[28px]" style={{ fontWeight: 700 }}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Invoice Table */}
      <div className="rounded-[24px] overflow-hidden" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-black/5">
              {["Invoice", "Date", "Items", "Amount", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left px-6 py-4 text-[#959ba5] text-[12px] uppercase tracking-wider" style={{ fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-black/5 hover:bg-violet-50/20 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-violet-400" />
                    <span className="text-[#242730] text-[14px]" style={{ fontWeight: 500 }}>{inv.id}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-[#959ba5] text-[14px]">{inv.date}</td>
                <td className="px-6 py-4 text-[#242730] text-[14px] max-w-[250px] truncate">{inv.items}</td>
                <td className="px-6 py-4 text-[#242730] text-[14px]" style={{ fontWeight: 600 }}>${inv.amount.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[12px] ${
                      inv.status === "paid" ? "text-emerald-600" : "text-amber-600"
                    }`}
                    style={{ background: inv.status === "paid" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)", fontWeight: 500 }}
                  >
                    {inv.status === "paid" ? "Paid" : "Refunded"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#959ba5] hover:text-violet-500 hover:bg-violet-50 transition">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#959ba5] hover:text-violet-500 hover:bg-violet-50 transition">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

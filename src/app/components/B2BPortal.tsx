import { useState } from "react";
import {
  Clock, TrendingUp, Users, UserPlus, UserMinus, BarChart3,
  ArrowUpRight, ArrowDownRight, Download, Filter
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

const learningTimeData = [
  { month: "Jan", hours: 120 }, { month: "Feb", hours: 145 },
  { month: "Mar", hours: 160 }, { month: "Apr", hours: 138 },
  { month: "May", hours: 175 }, { month: "Jun", hours: 190 },
  { month: "Jul", hours: 210 },
];

const skillGapData = [
  { skill: "React", pre: 35, post: 82 },
  { skill: "Python", pre: 42, post: 78 },
  { skill: "Design", pre: 28, post: 65 },
  { skill: "DevOps", pre: 20, post: 55 },
  { skill: "Data", pre: 38, post: 72 },
  { skill: "Security", pre: 15, post: 48 },
];

const radarData = [
  { subject: "Technical", pre: 45, post: 82 },
  { subject: "Design", pre: 30, post: 68 },
  { subject: "Leadership", pre: 55, post: 72 },
  { subject: "Communication", pre: 60, post: 78 },
  { subject: "Analytics", pre: 35, post: 75 },
  { subject: "Strategy", pre: 40, post: 65 },
];

const licenses = [
  { id: 1, name: "Nguyen Van A", email: "a.nguyen@corp.com", dept: "Engineering", status: "active", assigned: "Jan 15, 2026" },
  { id: 2, name: "Tran Thi B", email: "b.tran@corp.com", dept: "Design", status: "active", assigned: "Feb 3, 2026" },
  { id: 3, name: "Le Van C", email: "c.le@corp.com", dept: "Marketing", status: "active", assigned: "Feb 20, 2026" },
  { id: 4, name: "Pham Thi D", email: "d.pham@corp.com", dept: "Engineering", status: "revoked", assigned: "Jan 8, 2026" },
  { id: 5, name: "Hoang Van E", email: "e.hoang@corp.com", dept: "Sales", status: "active", assigned: "Mar 1, 2026" },
];

export default function B2BPortal() {
  const [licenseList, setLicenseList] = useState(licenses);
  const totalLicenses = 50;
  const activeLicenses = licenseList.filter((l) => l.status === "active").length;

  const toggleLicense = (id: number) => {
    setLicenseList(
      licenseList.map((l) =>
        l.id === id ? { ...l, status: l.status === "active" ? "revoked" : "active" } : l
      )
    );
  };

  return (
    <div className="p-8 font-['Poppins',sans-serif]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[26px] text-[#242730]" style={{ fontWeight: 700 }}>Organization Portal</h1>
          <p className="text-[#959ba5] text-[14px]">ROI-focused learning analytics for your team</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-[#242730] text-[14px] transition hover:bg-black/5" style={{ background: "rgba(255,255,255,0.7)", boxShadow: "0 2px 12px rgba(63,39,102,0.06)", fontWeight: 500 }}>
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-white text-[14px] transition-transform hover:scale-105" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 500 }}>
            <Download className="w-4 h-4" /> Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        {[
          { icon: Clock, label: "Avg. Learning Time", value: "4.2h/week", change: "+12%", up: true, gradient: "linear-gradient(135deg, #6ee7b7, #10b981)" },
          { icon: TrendingUp, label: "Skill Improvement", value: "+38%", change: "+8%", up: true, gradient: "linear-gradient(135deg, #93c5fd, #3b82f6)" },
          { icon: Users, label: "Active Seats", value: `${activeLicenses}/${totalLicenses}`, change: `${Math.round((activeLicenses / totalLicenses) * 100)}%`, up: true, gradient: "linear-gradient(135deg, #c4b5fd, #8b5cf6)" },
          { icon: BarChart3, label: "Course Completion", value: "76%", change: "+5%", up: true, gradient: "linear-gradient(135deg, #fcd34d, #f59e0b)" },
        ].map((stat, i) => (
          <div key={i} className="rounded-[24px] p-5 relative overflow-hidden" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: stat.gradient }}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-[#959ba5] text-[13px]">{stat.label}</span>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-[#242730] text-[28px]" style={{ fontWeight: 700 }}>{stat.value}</p>
              <span className={`flex items-center gap-0.5 text-[13px] mb-1 ${stat.up ? "text-emerald-500" : "text-red-500"}`}>
                {stat.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Learning Time Trend */}
        <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
          <h3 className="text-[#242730] text-[16px] mb-1" style={{ fontWeight: 600 }}>Learning Hours</h3>
          <p className="text-[#959ba5] text-[12px] mb-5">Total team hours per month</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={learningTimeData}>
              <defs>
                <linearGradient id="b2bGrad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6ee7b7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#959ba5", fontSize: 11 }} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "#242730", borderRadius: 12, border: "none", color: "white", fontSize: 12 }} />
              <Area type="natural" dataKey="hours" stroke="#10b981" strokeWidth={3} fill="url(#b2bGrad1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Skill Gap Analysis */}
        <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
          <h3 className="text-[#242730] text-[16px] mb-1" style={{ fontWeight: 600 }}>Skill Gap Analysis</h3>
          <p className="text-[#959ba5] text-[12px] mb-5">Pre vs. Post-Test Scores</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={skillGapData} barGap={2}>
              <XAxis dataKey="skill" axisLine={false} tickLine={false} tick={{ fill: "#959ba5", fontSize: 11 }} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: "#242730", borderRadius: 12, border: "none", color: "white", fontSize: 12 }} />
              <Bar dataKey="pre" radius={[6, 6, 0, 0]} fill="rgba(139,92,246,0.2)" name="Pre-Test" />
              <Bar dataKey="post" radius={[6, 6, 0, 0]} fill="#8b5cf6" name="Post-Test" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Competency Radar */}
        <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
          <h3 className="text-[#242730] text-[16px] mb-1" style={{ fontWeight: 600 }}>Team Competency</h3>
          <p className="text-[#959ba5] text-[12px] mb-3">Before & After Training</p>
          <ResponsiveContainer width="100%" height={190}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(0,0,0,0.05)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#959ba5", fontSize: 10 }} />
              <Radar name="Pre" dataKey="pre" stroke="#c4b5fd" fill="#c4b5fd" fillOpacity={0.2} />
              <Radar name="Post" dataKey="post" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* License Management */}
      <div className="rounded-[24px] overflow-hidden" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
        <div className="p-6 border-b border-black/5 flex items-center justify-between">
          <div>
            <h3 className="text-[#242730] text-[18px]" style={{ fontWeight: 600 }}>Seat Management</h3>
            <p className="text-[#959ba5] text-[13px]">{activeLicenses} of {totalLicenses} licenses assigned</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-[13px]" style={{ background: "linear-gradient(135deg, #6ee7b7, #10b981)", fontWeight: 500 }}>
              <UserPlus className="w-4 h-4" /> Assign License
            </button>
          </div>
        </div>
        {/* License Progress Bar */}
        <div className="px-6 py-3 border-b border-black/5">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-3 rounded-full bg-[#f0f0f5] overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${(activeLicenses / totalLicenses) * 100}%`, background: "linear-gradient(90deg, #a78bfa, #6366f1)" }} />
            </div>
            <span className="text-[13px] text-[#959ba5]" style={{ fontWeight: 500 }}>{activeLicenses}/{totalLicenses}</span>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-black/5">
              {["Member", "Department", "Status", "Assigned", "Action"].map((h) => (
                <th key={h} className="text-left px-6 py-3 text-[#959ba5] text-[12px] uppercase tracking-wider" style={{ fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {licenseList.map((l) => (
              <tr key={l.id} className="border-b border-black/5 hover:bg-violet-50/20 transition">
                <td className="px-6 py-3">
                  <div>
                    <p className="text-[#242730] text-[14px]" style={{ fontWeight: 500 }}>{l.name}</p>
                    <p className="text-[#959ba5] text-[12px]">{l.email}</p>
                  </div>
                </td>
                <td className="px-6 py-3 text-[#242730] text-[14px]">{l.dept}</td>
                <td className="px-6 py-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[12px] ${
                      l.status === "active" ? "text-emerald-600" : "text-red-500"
                    }`}
                    style={{ background: l.status === "active" ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)", fontWeight: 500 }}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${l.status === "active" ? "bg-emerald-500" : "bg-red-500"}`} />
                    {l.status === "active" ? "Active" : "Revoked"}
                  </span>
                </td>
                <td className="px-6 py-3 text-[#959ba5] text-[13px]">{l.assigned}</td>
                <td className="px-6 py-3">
                  <button
                    onClick={() => toggleLicense(l.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] transition ${
                      l.status === "active"
                        ? "text-red-500 border border-red-200 hover:bg-red-50"
                        : "text-emerald-600 border border-emerald-200 hover:bg-emerald-50"
                    }`}
                    style={{ fontWeight: 500 }}
                  >
                    {l.status === "active" ? (
                      <><UserMinus className="w-3.5 h-3.5" /> Revoke</>
                    ) : (
                      <><UserPlus className="w-3.5 h-3.5" /> Assign</>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

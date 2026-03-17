import { useState } from "react";
import {
  DollarSign, Users, BookOpen, TrendingUp, GripVertical,
  Plus, Trash2, ChevronDown, ChevronRight, Sparkles, Send,
  Video, FileText, HelpCircle, BarChart3, Eye
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 3200, students: 45 },
  { month: "Feb", revenue: 4100, students: 52 },
  { month: "Mar", revenue: 3800, students: 48 },
  { month: "Apr", revenue: 5200, students: 67 },
  { month: "May", revenue: 4800, students: 61 },
  { month: "Jun", revenue: 6100, students: 78 },
  { month: "Jul", revenue: 5500, students: 70 },
];

const students = [
  { id: 1, name: "Sarah Chen", email: "sarah@mail.com", course: "React Masterclass", progress: 85, enrolled: "Mar 2, 2026" },
  { id: 2, name: "Mike Torres", email: "mike@mail.com", course: "React Masterclass", progress: 62, enrolled: "Mar 5, 2026" },
  { id: 3, name: "Anna Kim", email: "anna@mail.com", course: "UI/UX Design", progress: 94, enrolled: "Feb 15, 2026" },
  { id: 4, name: "David Brown", email: "david@mail.com", course: "Python Basics", progress: 30, enrolled: "Mar 10, 2026" },
  { id: 5, name: "Lisa Wang", email: "lisa@mail.com", course: "React Masterclass", progress: 45, enrolled: "Mar 12, 2026" },
];

type CourseModule = { id: number; title: string; type: "video" | "quiz" | "text"; duration: string };

const initialModules: CourseModule[] = [
  { id: 1, title: "Welcome & Course Overview", type: "video", duration: "5:00" },
  { id: 2, title: "Setting Up Your Environment", type: "text", duration: "10 min read" },
  { id: 3, title: "Your First Component", type: "video", duration: "15:00" },
  { id: 4, title: "Knowledge Check", type: "quiz", duration: "5 questions" },
];

const aiSuggestions = [
  "Generate a quiz for 'React Hooks' chapter",
  "Summarize student feedback",
  "Create lesson outline for 'Advanced Patterns'",
  "Analyze student drop-off points",
];

export default function InstructorDashboard() {
  const [modules, setModules] = useState<CourseModule[]>(initialModules);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiChat, setAiChat] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi! I'm your AI teaching assistant. I can help you create quizzes, summarize content, analyze student performance, and more. What would you like to do?" },
  ]);
  const [dragItem, setDragItem] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"builder" | "analytics" | "students">("analytics");

  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const instructorShare = Math.round(totalRevenue * 0.7);

  const sendAiMessage = () => {
    if (!aiMessage.trim()) return;
    setAiChat([...aiChat, { role: "user", text: aiMessage }, { role: "ai", text: getAiResponse(aiMessage) }]);
    setAiMessage("");
  };

  const getAiResponse = (msg: string) => {
    if (msg.toLowerCase().includes("quiz")) return "I've generated a 10-question quiz covering React Hooks fundamentals. Topics include useState, useEffect, useContext, and custom hooks. Would you like to review and edit the questions?";
    if (msg.toLowerCase().includes("summary") || msg.toLowerCase().includes("summarize")) return "Based on 47 student reviews:\n- 92% positive sentiment\n- Top praise: Clear explanations, good examples\n- Areas for improvement: More practice exercises, faster Q&A responses";
    return "I can help with that! Here are some options:\n1. Generate quiz questions\n2. Create a lesson summary\n3. Analyze student engagement\n4. Draft assignment rubrics\n\nWhich would you prefer?";
  };

  const moveModule = (fromIdx: number, toIdx: number) => {
    const updated = [...modules];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    setModules(updated);
  };

  const addModule = () => {
    setModules([...modules, { id: Date.now(), title: "New Module", type: "video", duration: "0:00" }]);
  };

  const removeModule = (id: number) => {
    setModules(modules.filter((m) => m.id !== id));
  };

  return (
    <div className="p-8 font-['Poppins',sans-serif] relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[26px] text-[#242730]" style={{ fontWeight: 700 }}>Instructor Dashboard</h1>
          <p className="text-[#959ba5] text-[14px]">Manage your courses, track revenue, and engage students</p>
        </div>
        <button
          onClick={() => setAiOpen(!aiOpen)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white text-[14px] transition-transform hover:scale-105"
          style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", boxShadow: "0 8px 24px rgba(99,102,241,0.3)", fontWeight: 500 }}
        >
          <Sparkles className="w-4 h-4" />
          AI Assistant
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        {[
          { icon: DollarSign, label: "Revenue (Your 70%)", value: `$${instructorShare.toLocaleString()}`, color: "#10b981", gradient: "linear-gradient(135deg, #6ee7b7, #10b981)" },
          { icon: Users, label: "Total Students", value: "321", color: "#3b82f6", gradient: "linear-gradient(135deg, #93c5fd, #3b82f6)" },
          { icon: BookOpen, label: "Active Courses", value: "5", color: "#8b5cf6", gradient: "linear-gradient(135deg, #c4b5fd, #8b5cf6)" },
          { icon: TrendingUp, label: "Avg. Completion", value: "73%", color: "#f59e0b", gradient: "linear-gradient(135deg, #fcd34d, #f59e0b)" },
        ].map((stat, i) => (
          <div
            key={i}
            className="rounded-[24px] p-5 relative overflow-hidden"
            style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: stat.gradient }}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-[#959ba5] text-[13px]">{stat.label}</span>
            </div>
            <p className="text-[#242730] text-[28px]" style={{ fontWeight: 700 }}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 rounded-2xl inline-flex" style={{ background: "rgba(0,0,0,0.04)" }}>
        {[
          { key: "analytics" as const, label: "Analytics" },
          { key: "builder" as const, label: "Course Builder" },
          { key: "students" as const, label: "Students" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2 rounded-xl text-[14px] transition ${
              activeTab === tab.key ? "bg-white text-[#242730]" : "text-[#959ba5] hover:text-[#242730]"
            }`}
            style={activeTab === tab.key ? { boxShadow: "0 2px 8px rgba(63,39,102,0.08)", fontWeight: 600 } : { fontWeight: 500 }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Analytics Tab */}
      {activeTab === "analytics" && (
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
            <h3 className="text-[#242730] text-[18px] mb-1" style={{ fontWeight: 600 }}>Revenue Breakdown</h3>
            <p className="text-[#959ba5] text-[13px] mb-5">Your share: 70% | Platform: 30%</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#959ba5", fontSize: 12 }} />
                <YAxis hide />
                <Tooltip contentStyle={{ background: "#242730", borderRadius: 12, border: "none", color: "white", fontSize: 13 }} />
                <Area type="natural" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
            <h3 className="text-[#242730] text-[18px] mb-1" style={{ fontWeight: 600 }}>Student Enrollment</h3>
            <p className="text-[#959ba5] text-[13px] mb-5">Monthly new enrollments</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#959ba5", fontSize: 12 }} />
                <YAxis hide />
                <Tooltip contentStyle={{ background: "#242730", borderRadius: 12, border: "none", color: "white", fontSize: 13 }} />
                <Bar dataKey="students" radius={[8, 8, 0, 0]} fill="url(#barGrad)" />
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6ee7b7" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Course Builder Tab */}
      {activeTab === "builder" && (
        <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[#242730] text-[18px]" style={{ fontWeight: 600 }}>Course Modules</h3>
            <button
              onClick={addModule}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-[13px] transition-transform hover:scale-105"
              style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 500 }}
            >
              <Plus className="w-4 h-4" /> Add Module
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {modules.map((mod, idx) => (
              <div
                key={mod.id}
                draggable
                onDragStart={() => setDragItem(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragItem !== null) moveModule(dragItem, idx);
                  setDragItem(null);
                }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-black/5 hover:border-violet-200 transition-all cursor-grab active:cursor-grabbing"
                style={{ boxShadow: "0 2px 8px rgba(63,39,102,0.04)" }}
              >
                <GripVertical className="w-5 h-5 text-[#959ba5]" />
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background: mod.type === "video" ? "rgba(139,92,246,0.1)" : mod.type === "quiz" ? "rgba(245,158,11,0.1)" : "rgba(59,130,246,0.1)",
                  }}
                >
                  {mod.type === "video" ? (
                    <Video className="w-4 h-4 text-violet-500" />
                  ) : mod.type === "quiz" ? (
                    <HelpCircle className="w-4 h-4 text-amber-500" />
                  ) : (
                    <FileText className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#242730] text-[14px] truncate" style={{ fontWeight: 500 }}>{mod.title}</p>
                  <p className="text-[#959ba5] text-[12px]">{mod.duration}</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg text-[11px] capitalize" style={{ background: "rgba(0,0,0,0.04)", fontWeight: 500, color: "#959ba5" }}>
                  {mod.type}
                </span>
                <button onClick={() => removeModule(mod.id)} className="text-red-400/50 hover:text-red-500 transition">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Students Tab */}
      {activeTab === "students" && (
        <div className="rounded-[24px] overflow-hidden" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
          <table className="w-full">
            <thead>
              <tr className="border-b border-black/5">
                {["Student", "Course", "Progress", "Enrolled"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[#959ba5] text-[12px] uppercase tracking-wider" style={{ fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-b border-black/5 hover:bg-violet-50/30 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-[12px] text-white" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600 }}>
                        {s.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-[#242730] text-[14px]" style={{ fontWeight: 500 }}>{s.name}</p>
                        <p className="text-[#959ba5] text-[12px]">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#242730] text-[14px]">{s.course}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-[100px] h-2 rounded-full bg-[#f0f0f5] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${s.progress}%`, background: s.progress > 80 ? "linear-gradient(90deg, #6ee7b7, #10b981)" : s.progress > 50 ? "linear-gradient(90deg, #93c5fd, #3b82f6)" : "linear-gradient(90deg, #fcd34d, #f59e0b)" }} />
                      </div>
                      <span className="text-[13px] text-[#242730]" style={{ fontWeight: 500 }}>{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#959ba5] text-[13px]">{s.enrolled}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* AI Assistant Sidebar */}
      {aiOpen && (
        <div className="fixed top-0 right-0 h-full w-[380px] z-50 flex flex-col" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(30px)", boxShadow: "-10px 0 60px rgba(63,39,102,0.1)" }}>
          <div className="p-5 border-b border-black/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)" }}>
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-[#242730] text-[16px]" style={{ fontWeight: 600 }}>AI Assistant</span>
            </div>
            <button onClick={() => setAiOpen(false)} className="text-[#959ba5] hover:text-[#242730] text-[20px]">&times;</button>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-b border-black/5">
            <p className="text-[#959ba5] text-[11px] uppercase tracking-wider mb-2" style={{ fontWeight: 600 }}>Quick Actions</p>
            <div className="flex flex-wrap gap-2">
              {aiSuggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { setAiMessage(s); }}
                  className="px-3 py-1.5 rounded-xl text-[12px] text-[#6366f1] border border-violet-200 hover:bg-violet-50 transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {aiChat.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-[13px] whitespace-pre-line ${
                    msg.role === "user" ? "text-white" : "text-[#242730]"
                  }`}
                  style={{
                    background: msg.role === "user" ? "linear-gradient(135deg, #a78bfa, #6366f1)" : "rgba(0,0,0,0.03)",
                    fontWeight: 400,
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-black/5">
            <div className="flex gap-2">
              <input
                value={aiMessage}
                onChange={(e) => setAiMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendAiMessage()}
                placeholder="Ask AI anything..."
                className="flex-1 bg-[#f4f4f9] rounded-xl px-4 py-2.5 text-[14px] text-[#242730] placeholder:text-[#959ba5] outline-none focus:ring-2 focus:ring-violet-300"
              />
              <button onClick={sendAiMessage} className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)" }}>
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

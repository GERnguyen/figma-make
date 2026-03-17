import { useState, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft, Play, Pause, SkipForward, SkipBack, Maximize2,
  PictureInPicture2, MessageSquare, StickyNote, Trophy,
  ChevronDown, Send, Star, Lock, Award, Zap, Target, Crown,
  CheckCircle2, AlertCircle
} from "lucide-react";

const chapters = [
  { id: 1, title: "Introduction to React", duration: "12:30", completed: true },
  { id: 2, title: "Component Architecture", duration: "18:45", completed: true },
  { id: 3, title: "State Management", duration: "22:10", completed: false, current: true },
  { id: 4, title: "Hooks Deep Dive", duration: "25:00", completed: false },
  { id: 5, title: "Performance Optimization", duration: "15:30", completed: false },
  { id: 6, title: "Testing & Deployment", duration: "20:15", completed: false },
];

const notes = [
  { id: 1, time: "03:24", text: "Key concept: useState returns an array with value and setter" },
  { id: 2, time: "08:15", text: "useEffect cleanup function runs before next effect" },
  { id: 3, time: "12:45", text: "Custom hooks must start with 'use' prefix" },
];

const qna = [
  { id: 1, user: "Alex M.", question: "What's the difference between useMemo and useCallback?", time: "2 hours ago", replies: 3 },
  { id: 2, user: "Sarah K.", question: "When should we avoid using useEffect?", time: "5 hours ago", replies: 7 },
];

const achievements = [
  { id: 1, icon: Zap, title: "Fast Learner", desc: "Complete 5 lessons in one day", unlocked: true, color: "#f59e0b" },
  { id: 2, icon: Target, title: "Quiz Master", desc: "Score 90%+ on 3 quizzes", unlocked: true, color: "#10b981" },
  { id: 3, icon: Crown, title: "Course Champion", desc: "Complete the full course", unlocked: false, color: "#8b5cf6" },
  { id: 4, icon: Award, title: "Top Contributor", desc: "Answer 10 Q&A questions", unlocked: false, color: "#3b82f6" },
];

const leaderboard = [
  { rank: 1, name: "Annie Leonchart", points: 2450, avatar: "AL" },
  { rank: 2, name: "Mike Torres", points: 2280, avatar: "MT" },
  { rank: 3, name: "Sarah Chen", points: 2150, avatar: "SC" },
  { rank: 4, name: "You", points: 1890, avatar: "YO", isYou: true },
  { rank: 5, name: "David Kim", points: 1750, avatar: "DK" },
];

export default function CoursePlayer() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(33);
  const [currentTime, setCurrentTime] = useState("03:24");
  const [sideTab, setSideTab] = useState<"qa" | "notes" | "achievements">("qa");
  const [noteText, setNoteText] = useState("");
  const [questionText, setQuestionText] = useState("");
  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

  const totalProgress = 45;
  const quizScore = 82;
  const canCertify = totalProgress === 100 && quizScore > 70;
  const canRefund = true; // within 30 days

  return (
    <div className="h-screen w-full flex flex-col font-['Poppins',sans-serif]" style={{ background: "#0f0f1a" }}>
      {/* Top Bar */}
      <div className="h-14 flex items-center px-6 gap-4 border-b border-white/5">
        <button onClick={() => navigate(-1)} className="text-white/60 hover:text-white transition">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-white text-[15px] flex-1" style={{ fontWeight: 600 }}>React Masterclass - State Management</h1>
        <div className="flex items-center gap-3">
          {/* Refund Button */}
          {canRefund && (
            <button className="px-3 py-1.5 rounded-xl text-[12px] border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              Request Refund
              <span className="ml-1 px-1.5 py-0.5 rounded-md text-[10px] bg-amber-500/20">29d left</span>
            </button>
          )}
          {/* Certificate Button */}
          <button
            disabled={!canCertify}
            className={`px-4 py-1.5 rounded-xl text-[12px] flex items-center gap-1.5 transition ${
              canCertify
                ? "bg-emerald-500 text-white hover:bg-emerald-600"
                : "bg-white/5 text-white/30 cursor-not-allowed"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Claim Certificate
            {!canCertify && <Lock className="w-3 h-3 ml-1" />}
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Chapter List */}
        <div className="w-[260px] shrink-0 border-r border-white/5 overflow-y-auto" style={{ background: "rgba(255,255,255,0.02)" }}>
          <div className="p-4">
            <p className="text-white/40 text-[11px] uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Course Content</p>
            <div className="flex flex-col gap-1">
              {chapters.map((ch) => (
                <button
                  key={ch.id}
                  className={`text-left p-3 rounded-2xl transition-all ${
                    ch.current
                      ? "text-white"
                      : ch.completed
                      ? "text-white/40 hover:text-white/60"
                      : "text-white/30 hover:text-white/50"
                  }`}
                  style={ch.current ? { background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.2)" } : {}}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] shrink-0 ${
                        ch.completed
                          ? "bg-emerald-500/20 text-emerald-400"
                          : ch.current
                          ? "bg-violet-500/20 text-violet-400"
                          : "bg-white/5 text-white/30"
                      }`}
                      style={{ fontWeight: 600 }}
                    >
                      {ch.completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : ch.id}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] truncate" style={{ fontWeight: ch.current ? 600 : 400 }}>{ch.title}</p>
                      <p className="text-[11px] text-white/30">{ch.duration}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Progress Summary */}
          <div className="mx-4 mb-4 p-4 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <p className="text-white/40 text-[11px] uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Progress</p>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${totalProgress}%`, background: "linear-gradient(90deg, #6ee7b7, #3b82f6)" }} />
              </div>
              <span className="text-white/60 text-[12px]" style={{ fontWeight: 500 }}>{totalProgress}%</span>
            </div>
            <p className="text-white/30 text-[11px]">Quiz Score: {quizScore}%</p>
            {totalProgress < 100 && (
              <p className="text-amber-400/60 text-[10px] mt-2 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Complete 100% + Quiz &gt;70% for certificate
              </p>
            )}
          </div>
        </div>

        {/* Video Player Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Video */}
          <div className="flex-1 relative bg-black flex items-center justify-center">
            {/* Dynamic Watermark */}
            <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
              <div className="absolute top-[20%] left-[15%] text-white/[0.04] text-[14px] rotate-[-20deg] select-none" style={{ fontWeight: 500 }}>
                annie_leonchart@mail.com - LearnHub
              </div>
              <div className="absolute top-[50%] left-[40%] text-white/[0.04] text-[14px] rotate-[-20deg] select-none" style={{ fontWeight: 500 }}>
                annie_leonchart@mail.com - LearnHub
              </div>
              <div className="absolute top-[75%] left-[10%] text-white/[0.04] text-[14px] rotate-[-20deg] select-none" style={{ fontWeight: 500 }}>
                User ID: 847291 - {new Date().toISOString().split("T")[0]}
              </div>
            </div>

            <div className="text-center z-10">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(139,92,246,0.2)", backdropFilter: "blur(10px)" }}>
                <Play className="w-10 h-10 text-violet-400 ml-1" />
              </div>
              <p className="text-white/40 text-[13px]">Click to play video</p>
            </div>

            {/* Watermark indicator */}
            <div className="absolute top-4 right-4 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}>
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/40 text-[11px]">Dynamic Watermark Active</span>
            </div>
          </div>

          {/* Controls */}
          <div className="px-6 py-4" style={{ background: "rgba(255,255,255,0.02)" }}>
            {/* Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-white/10 mb-4 cursor-pointer relative group">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${progress}%`, background: "linear-gradient(90deg, #a78bfa, #6366f1)" }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-lg opacity-0 group-hover:opacity-100 transition"
                style={{ left: `${progress}%`, transform: `translate(-50%, -50%)` }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="text-white/40 hover:text-white transition">
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)" }}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <button className="text-white/40 hover:text-white transition">
                  <SkipForward className="w-5 h-5" />
                </button>
                <span className="text-white/40 text-[13px] ml-2">{currentTime} / 22:10</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const idx = speeds.indexOf(speed);
                    setSpeed(speeds[(idx + 1) % speeds.length]);
                  }}
                  className="px-3 py-1 rounded-lg text-[13px] text-white/60 hover:text-white transition"
                  style={{ background: "rgba(255,255,255,0.05)", fontWeight: 500 }}
                >
                  {speed}x
                </button>
                <button className="text-white/40 hover:text-white transition">
                  <PictureInPicture2 className="w-5 h-5" />
                </button>
                <button className="text-white/40 hover:text-white transition">
                  <Maximize2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-[340px] shrink-0 border-l border-white/5 flex flex-col" style={{ background: "rgba(255,255,255,0.02)" }}>
          {/* Tabs */}
          <div className="flex border-b border-white/5">
            {[
              { key: "qa" as const, icon: MessageSquare, label: "Q&A" },
              { key: "notes" as const, icon: StickyNote, label: "Notes" },
              { key: "achievements" as const, icon: Trophy, label: "Badges" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSideTab(tab.key)}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-[12px] transition ${
                  sideTab === tab.key ? "text-violet-400 border-b-2 border-violet-400" : "text-white/30 hover:text-white/50"
                }`}
                style={{ fontWeight: 500 }}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {/* Q&A Tab */}
            {sideTab === "qa" && (
              <div className="flex flex-col gap-3">
                {qna.map((q) => (
                  <div key={q.id} className="p-3.5 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] text-white" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600 }}>
                        {q.user[0]}
                      </div>
                      <span className="text-white/60 text-[12px]" style={{ fontWeight: 500 }}>{q.user}</span>
                      <span className="text-white/20 text-[11px] ml-auto">{q.time}</span>
                    </div>
                    <p className="text-white/80 text-[13px] mb-2">{q.question}</p>
                    <p className="text-violet-400/60 text-[11px]">{q.replies} replies</p>
                  </div>
                ))}
                <div className="mt-2">
                  <div className="flex gap-2">
                    <input
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                      placeholder="Ask a question..."
                      className="flex-1 bg-white/5 rounded-xl px-3 py-2.5 text-[13px] text-white placeholder:text-white/20 border border-white/5 outline-none focus:border-violet-500/30"
                    />
                    <button className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)" }}>
                      <Send className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Notes Tab */}
            {sideTab === "notes" && (
              <div className="flex flex-col gap-3">
                {notes.map((n) => (
                  <div key={n.id} className="p-3.5 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <span className="inline-block px-2 py-0.5 rounded-md text-[10px] text-cyan-400 mb-2" style={{ background: "rgba(34,211,238,0.1)", fontWeight: 600 }}>
                      {n.time}
                    </span>
                    <p className="text-white/70 text-[13px]">{n.text}</p>
                  </div>
                ))}
                <div className="mt-2">
                  <textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder={`Add note at ${currentTime}...`}
                    rows={3}
                    className="w-full bg-white/5 rounded-xl px-3 py-2.5 text-[13px] text-white placeholder:text-white/20 border border-white/5 outline-none focus:border-violet-500/30 resize-none"
                  />
                  <button className="mt-2 w-full py-2 rounded-xl text-[13px] text-white" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 500 }}>
                    Save Note
                  </button>
                </div>
              </div>
            )}

            {/* Achievements Tab */}
            {sideTab === "achievements" && (
              <div>
                <p className="text-white/40 text-[11px] uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Achievements</p>
                <div className="grid grid-cols-2 gap-2.5 mb-6">
                  {achievements.map((a) => (
                    <div
                      key={a.id}
                      className={`p-3 rounded-2xl text-center relative ${a.unlocked ? "" : "opacity-40"}`}
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      {!a.unlocked && <Lock className="absolute top-2 right-2 w-3 h-3 text-white/20" />}
                      <div
                        className="w-10 h-10 rounded-2xl mx-auto mb-2 flex items-center justify-center"
                        style={{
                          background: a.unlocked ? `${a.color}20` : "rgba(255,255,255,0.03)",
                          boxShadow: a.unlocked ? `0 4px 15px ${a.color}30` : "none",
                        }}
                      >
                        <a.icon className="w-5 h-5" style={{ color: a.unlocked ? a.color : "rgba(255,255,255,0.2)" }} />
                      </div>
                      <p className="text-[11px] text-white/80" style={{ fontWeight: 600 }}>{a.title}</p>
                      <p className="text-[10px] text-white/30 mt-0.5">{a.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="text-white/40 text-[11px] uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Leaderboard</p>
                <div className="flex flex-col gap-1.5">
                  {leaderboard.map((l) => (
                    <div
                      key={l.rank}
                      className={`flex items-center gap-3 p-2.5 rounded-xl ${l.isYou ? "" : ""}`}
                      style={l.isYou ? { background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.15)" } : {}}
                    >
                      <span className="w-5 text-center text-[12px] text-white/40" style={{ fontWeight: 600 }}>
                        {l.rank <= 3 ? ["🥇", "🥈", "🥉"][l.rank - 1] : `#${l.rank}`}
                      </span>
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] text-white"
                        style={{ background: l.isYou ? "linear-gradient(135deg, #a78bfa, #6366f1)" : "rgba(255,255,255,0.08)", fontWeight: 600 }}
                      >
                        {l.avatar}
                      </div>
                      <span className={`flex-1 text-[12px] ${l.isYou ? "text-violet-400" : "text-white/60"}`} style={{ fontWeight: l.isYou ? 600 : 400 }}>
                        {l.name}
                      </span>
                      <span className="text-[12px] text-white/40" style={{ fontWeight: 500 }}>{l.points.toLocaleString()}</span>
                      <Star className="w-3 h-3 text-amber-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { ChevronLeft, ChevronRight, Heart, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import imgFrame15 from "figma:asset/afccbb322710203dc62174522009d28ae64f1597.png";
import imgFrame16 from "figma:asset/0bcc4d0a08dd79ebd671821439ca248ebe723006.png";
import imgFrame17 from "figma:asset/0593ca9eec1fd8693fd357167a2e507bc8e8b53f.png";
import imgFrame18 from "figma:asset/b3aae9c2ca05cde4f051af19d7f58e17bd15956b.png";
import imgFrame19 from "figma:asset/e7ca54343d3a3ff970c127db7a4c8b24fc8275b2.png";
import imgFolder from "figma:asset/96056b359ab11650c5eda1f00f8dc449ce1a51db.png";
import imgAvatar from "figma:asset/52a7f5c3c9fae7631c46edfa69b573dcd13972bc.png";
import imgAvatar1 from "figma:asset/ce623c01331e494656939cd5e490202dd312c2f1.png";
import { useNavigate } from "react-router";

const wordSets = [
  { id: 1, title: "Books and Library", gradient: "linear-gradient(135deg, #fbc2eb, #a6c1ee)", img: imgFrame15 },
  { id: 2, title: "Countries and cities", gradient: "linear-gradient(135deg, #a1ffce, #6ec6ff)", img: imgFrame16 },
  { id: 3, title: "What is o'clock now?", gradient: "linear-gradient(135deg, #c3cfe2, #f5f7fa)", img: imgFrame17 },
  { id: 4, title: "Travel & Adventure", gradient: "linear-gradient(135deg, #ffecd2, #fcb69f)", img: imgFrame15 },
];

const quickStart = [
  { id: 1, title: "Exam", time: "20 min", img: imgFrame18, gradient: "linear-gradient(135deg, #fbc2eb, #a18cd1)" },
  { id: 2, title: "Writing", time: "15 min", img: imgFrame19, gradient: "linear-gradient(135deg, #a1c4fd, #c2e9fb)" },
  { id: 3, title: "Grammar", time: "17 min", img: imgFolder, gradient: "linear-gradient(135deg, #d4fc79, #96e6a1)" },
];

const statsData = [
  { month: "Jan", line1: 65, line2: 45 },
  { month: "Feb", line1: 55, line2: 50 },
  { month: "Mar", line1: 70, line2: 40 },
  { month: "Apr", line1: 50, line2: 55 },
  { month: "May", line1: 60, line2: 48 },
  { month: "Jun", line1: 45, line2: 52 },
  { month: "Jul", line1: 55, line2: 58 },
  { month: "Aug", line1: 75, line2: 50 },
  { month: "Sep", line1: 65, line2: 55 },
  { month: "Oct", line1: 60, line2: 52 },
  { month: "Nov", line1: 70, line2: 48 },
  { month: "Dec", line1: 80, line2: 55 },
];

const recentCourses = [
  { id: 1, title: "React Masterclass", progress: 72, instructor: "Sarah Chen" },
  { id: 2, title: "UI/UX Design", progress: 45, instructor: "Mike Torres" },
  { id: 3, title: "Python for Data Science", progress: 88, instructor: "Anna Kim" },
];

export default function StudentDashboard() {
  const [year, setYear] = useState(2026);
  const [cardOffset, setCardOffset] = useState(0);
  const navigate = useNavigate();

  return (
    <div className="p-8 font-['Poppins',sans-serif]">
      <div className="flex gap-8">
        {/* Left Content */}
        <div className="flex-1 min-w-0">
          {/* Word Sets */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[22px] text-[#242730]" style={{ fontWeight: 700 }}>Word Sets</h2>
              <div className="flex gap-3">
                <button
                  onClick={() => setCardOffset(Math.max(0, cardOffset - 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 transition"
                >
                  <ChevronLeft className="w-5 h-5 text-[#959ba5]" />
                </button>
                <button
                  onClick={() => setCardOffset(Math.min(wordSets.length - 3, cardOffset + 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 transition"
                >
                  <ChevronRight className="w-5 h-5 text-[#242730]" />
                </button>
              </div>
            </div>
            <div className="flex gap-5 overflow-hidden">
              {wordSets.slice(cardOffset, cardOffset + 3).map((set) => (
                <div
                  key={set.id}
                  className="flex-1 h-[180px] rounded-[24px] relative overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]"
                  style={{ background: set.gradient, boxShadow: "10px 10px 80px rgba(63,39,102,0.1)" }}
                >
                  <div className="absolute top-0 left-4 w-[120px] h-[120px] rounded-full overflow-hidden">
                    <img src={set.img} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.3)", backdropFilter: "blur(25px)" }}>
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white text-[16px]" style={{ fontWeight: 700 }}>{set.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[22px] text-[#242730]" style={{ fontWeight: 700 }}>Statistics</h2>
              <div className="flex items-center gap-4">
                <button onClick={() => setYear(year - 1)}>
                  <ChevronLeft className="w-5 h-5 text-[#242730]" />
                </button>
                <span className="text-[15px] text-[#242730]" style={{ fontWeight: 400 }}>{year}</span>
                <button onClick={() => setYear(year + 1)}>
                  <ChevronRight className="w-5 h-5 text-[#242730]" />
                </button>
              </div>
            </div>
            <div
              className="bg-white rounded-[24px] p-6 relative"
              style={{ boxShadow: "10px 10px 80px rgba(63,39,102,0.1)" }}
            >
              <div className="absolute top-5 right-[35%] bg-[#242730] px-5 py-1.5 rounded-lg z-10" style={{ boxShadow: "0 8px 40px rgba(73,28,100,0.2)" }}>
                <p className="text-white text-[14px] text-center" style={{ fontWeight: 500 }}>4.5</p>
                <p className="text-white text-[12px] text-center" style={{ fontWeight: 400 }}>Points</p>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={statsData}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#959ba5", fontSize: 12 }} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: "#242730", borderRadius: 8, border: "none", color: "white" }}
                    labelStyle={{ color: "#959ba5" }}
                  />
                  <Line type="natural" dataKey="line1" stroke="url(#grad1)" strokeWidth={3} dot={false} />
                  <Line type="natural" dataKey="line2" stroke="url(#grad2)" strokeWidth={3} dot={false} />
                  <defs>
                    <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#CBABDA" />
                      <stop offset="50%" stopColor="#D76BAB" />
                      <stop offset="100%" stopColor="#8764F6" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#78D4DA" />
                      <stop offset="50%" stopColor="#6BBDD7" />
                      <stop offset="100%" stopColor="#64E3FF" />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Continue Learning */}
          <div>
            <h2 className="text-[22px] text-[#242730] mb-5" style={{ fontWeight: 700 }}>Continue Learning</h2>
            <div className="flex flex-col gap-3">
              {recentCourses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => navigate(`/player/${course.id}`)}
                  className="bg-white rounded-[20px] p-5 flex items-center gap-5 cursor-pointer transition-all hover:scale-[1.01]"
                  style={{ boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)" }}>
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] text-[#242730] truncate" style={{ fontWeight: 500 }}>{course.title}</p>
                    <p className="text-[12px] text-[#959ba5]">{course.instructor}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-[120px] h-2 rounded-full bg-[#f0f0f5] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${course.progress}%`,
                          background: "linear-gradient(90deg, #6ee7b7, #3b82f6)",
                        }}
                      />
                    </div>
                    <span className="text-[13px] text-[#242730]" style={{ fontWeight: 500 }}>{course.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-[280px] shrink-0">
          {/* Profile Card */}
          <div
            className="rounded-[28px] p-6 text-center mb-6 relative overflow-hidden"
            style={{ background: "rgba(255,255,255,0.5)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 80px rgba(63,39,102,0.1)" }}
          >
            <div className="w-[100px] h-[100px] rounded-full mx-auto mb-4 relative border-4 border-white overflow-hidden" style={{ boxShadow: "0 8px 32px rgba(63,39,102,0.15)" }}>
              <img src={imgAvatar} alt="Profile" className="w-full h-full object-cover" />
              <img src={imgAvatar1} alt="" className="absolute inset-[10%] w-[80%] h-[80%] object-cover" />
            </div>
            <p className="text-[#242730] text-[16px]" style={{ fontWeight: 600 }}>Annie Leonchart</p>
            <p className="text-[#959ba5] text-[13px] mb-4">annie_leonchart@mail.com</p>
            <div className="flex border-t border-black/5 pt-4">
              <div className="flex-1">
                <p className="text-[#959ba5] text-[13px]">Lessons</p>
                <p className="text-[#242730] text-[24px]" style={{ fontWeight: 700 }}>24</p>
              </div>
              <div className="w-px bg-black/10" />
              <div className="flex-1">
                <p className="text-[#959ba5] text-[13px]">Terms</p>
                <p className="text-[#242730] text-[24px]" style={{ fontWeight: 700 }}>1</p>
              </div>
            </div>
          </div>

          {/* Quick Start */}
          <h2 className="text-[22px] text-[#242730] mb-4" style={{ fontWeight: 700 }}>Quick Start</h2>
          <div className="flex flex-col gap-3">
            {quickStart.map((item, i) => (
              <div
                key={item.id}
                className="bg-white rounded-[20px] p-4 flex items-center gap-4 cursor-pointer transition-all hover:translate-x-1"
                style={{
                  boxShadow: "10px 10px 80px rgba(63,39,102,0.1)",
                  marginLeft: `${i * 10}px`,
                }}
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 relative" style={{ background: item.gradient }}>
                  <img src={item.img} alt="" className="absolute inset-1 w-[calc(100%-8px)] h-[calc(100%-8px)] object-cover rounded-full" />
                </div>
                <div>
                  <p className="text-[#242730] text-[14px]" style={{ fontWeight: 500 }}>{item.title}</p>
                  <p className="text-[#959ba5] text-[12px]">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

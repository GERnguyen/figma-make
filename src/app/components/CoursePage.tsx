import { useNavigate, useParams } from "react-router";
import {
  Star, Clock, Users, Play, BookOpen, Award, ShieldCheck,
  ChevronRight, Heart, Share2, AlertCircle
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function CoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = {
    title: "React Masterclass 2026",
    instructor: "Sarah Chen",
    rating: 4.8,
    students: 2450,
    duration: "28 hours",
    lessons: 42,
    price: 49.99,
    originalPrice: 89.99,
    description: "Master React from fundamentals to advanced patterns. Build real-world projects with hooks, context, and modern state management. This course covers everything you need to become a professional React developer.",
    image: "https://images.unsplash.com/photo-1759884248009-92c5e957708e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMGNvdXJzZXxlbnwxfHx8fDE3NzM3MjEzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    chapters: [
      { title: "Introduction & Setup", lessons: 5, duration: "2h" },
      { title: "React Fundamentals", lessons: 8, duration: "5h" },
      { title: "Hooks Deep Dive", lessons: 10, duration: "7h" },
      { title: "State Management", lessons: 8, duration: "6h" },
      { title: "Performance & Testing", lessons: 6, duration: "4h" },
      { title: "Final Project", lessons: 5, duration: "4h" },
    ],
  };

  return (
    <div className="p-8 font-['Poppins',sans-serif] max-w-[1100px] mx-auto">
      <div className="flex gap-8">
        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Hero */}
          <div className="rounded-[24px] overflow-hidden mb-6 relative h-[320px]">
            <ImageWithFallback src={course.image} alt={course.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%)" }} />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block px-3 py-1 rounded-lg text-white text-[12px] mb-3" style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", fontWeight: 500 }}>
                Development
              </span>
              <h1 className="text-white text-[28px] mb-2" style={{ fontWeight: 700 }}>{course.title}</h1>
              <p className="text-white/70 text-[14px]">by {course.instructor}</p>
            </div>
            <button
              onClick={() => navigate(`/player/${id}`)}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center transition-transform hover:scale-110"
              style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(20px)" }}
            >
              <Play className="w-7 h-7 text-white ml-1" />
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-5 mb-6">
            {[
              { icon: Star, label: `${course.rating} Rating`, color: "#f59e0b" },
              { icon: Users, label: `${course.students.toLocaleString()} Students`, color: "#3b82f6" },
              { icon: Clock, label: course.duration, color: "#8b5cf6" },
              { icon: BookOpen, label: `${course.lessons} Lessons`, color: "#10b981" },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-2xl" style={{ background: "rgba(255,255,255,0.7)", boxShadow: "0 2px 10px rgba(63,39,102,0.05)" }}>
                <s.icon className="w-4 h-4" style={{ color: s.color }} />
                <span className="text-[#242730] text-[13px]" style={{ fontWeight: 500 }}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="rounded-[24px] p-6 mb-6" style={{ background: "rgba(255,255,255,0.7)", boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}>
            <h2 className="text-[#242730] text-[20px] mb-3" style={{ fontWeight: 700 }}>About This Course</h2>
            <p className="text-[#959ba5] text-[14px] leading-relaxed">{course.description}</p>
          </div>

          {/* Curriculum */}
          <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}>
            <h2 className="text-[#242730] text-[20px] mb-5" style={{ fontWeight: 700 }}>Curriculum</h2>
            <div className="flex flex-col gap-2">
              {course.chapters.map((ch, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-violet-50/30 transition">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[14px] text-white" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600 }}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#242730] text-[15px]" style={{ fontWeight: 500 }}>{ch.title}</p>
                    <p className="text-[#959ba5] text-[12px]">{ch.lessons} lessons &bull; {ch.duration}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#959ba5]" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-[320px] shrink-0">
          <div className="rounded-[24px] p-6 sticky top-8" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.08)" }}>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-[#242730] text-[32px]" style={{ fontWeight: 700 }}>${course.price}</span>
              <span className="text-[#959ba5] text-[16px] line-through mb-1">${course.originalPrice}</span>
            </div>
            <p className="text-emerald-500 text-[13px] mb-5" style={{ fontWeight: 500 }}>
              {Math.round((1 - course.price / course.originalPrice) * 100)}% off — Limited time!
            </p>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full py-3.5 rounded-2xl text-white text-[15px] mb-3 transition-transform hover:scale-[1.01]"
              style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600, boxShadow: "0 8px 24px rgba(99,102,241,0.3)" }}
            >
              Enroll Now
            </button>
            <button
              onClick={() => navigate(`/player/${id}`)}
              className="w-full py-3.5 rounded-2xl text-[#242730] text-[15px] mb-5 border border-black/10 hover:bg-black/5 transition"
              style={{ fontWeight: 500 }}
            >
              Start Free Preview
            </button>

            <div className="flex gap-2 mb-5">
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[#959ba5] text-[13px] border border-black/5 hover:bg-black/5 transition">
                <Heart className="w-4 h-4" /> Wishlist
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[#959ba5] text-[13px] border border-black/5 hover:bg-black/5 transition">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>

            <div className="border-t border-black/5 pt-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[#959ba5] text-[13px]">
                <Award className="w-4 h-4 text-violet-500" />
                <span>Certificate of Completion</span>
              </div>
              <div className="flex items-center gap-2 text-[#959ba5] text-[13px]">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>30-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-[#959ba5] text-[13px]">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span>Lifetime access included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

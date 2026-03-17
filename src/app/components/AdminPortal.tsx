import { useState } from "react";
import {
  ShieldCheck, Eye, CheckCircle, XCircle, Clock, ChevronRight,
  ChevronDown, FileText, User, FolderTree, Plus, Pencil, Trash2,
  BookOpen, Palette, Code, BarChart3, Globe, Music, Camera, Cpu
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const pendingCourses = [
  {
    id: 1, title: "Machine Learning A-Z", instructor: "Dr. Sarah Park", submitted: "Mar 15, 2026",
    category: "Data Science", lessons: 42, duration: "28h", status: "pending",
    thumbnail: "https://images.unsplash.com/photo-1759884248009-92c5e957708e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMGNvdXJzZXxlbnwxfHx8fDE3NzM3MjEzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2, title: "Creative Photography", instructor: "Mike Chen", submitted: "Mar 14, 2026",
    category: "Photography", lessons: 24, duration: "16h", status: "pending",
    thumbnail: "https://images.unsplash.com/photo-1646038572815-43fe759e459b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZCUyMHB1cnBsZXxlbnwxfHx8fDE3NzM3MjEzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3, title: "Digital Marketing Pro", instructor: "Anna Lee", submitted: "Mar 13, 2026",
    category: "Marketing", lessons: 18, duration: "12h", status: "pending",
    thumbnail: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwc2NyZWVufGVufDF8fHx8MTc3MzY2NTIyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const pendingInstructors = [
  { id: 1, name: "James Wilson", email: "james@univ.edu", expertise: "AI/ML", experience: "8 years", submitted: "Mar 16, 2026" },
  { id: 2, name: "Maria Garcia", email: "maria@design.co", expertise: "UI/UX", experience: "5 years", submitted: "Mar 15, 2026" },
  { id: 3, name: "Raj Patel", email: "raj@tech.com", expertise: "Cloud Computing", experience: "10 years", submitted: "Mar 14, 2026" },
];

type Category = {
  id: number;
  name: string;
  icon: typeof BookOpen;
  children?: { id: number; name: string; icon: typeof BookOpen }[];
};

const initialCategories: Category[] = [
  {
    id: 1, name: "Development", icon: Code,
    children: [
      { id: 11, name: "Web Development", icon: Globe },
      { id: 12, name: "Mobile Development", icon: Cpu },
      { id: 13, name: "Data Science", icon: BarChart3 },
    ],
  },
  {
    id: 2, name: "Design", icon: Palette,
    children: [
      { id: 21, name: "UI/UX Design", icon: Palette },
      { id: 22, name: "Photography", icon: Camera },
    ],
  },
  {
    id: 3, name: "Business", icon: BarChart3,
    children: [
      { id: 31, name: "Marketing", icon: Globe },
      { id: 32, name: "Finance", icon: BarChart3 },
    ],
  },
  {
    id: 4, name: "Arts", icon: Music,
    children: [
      { id: 41, name: "Music Production", icon: Music },
    ],
  },
];

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState<"courses" | "instructors" | "categories">("courses");
  const [courses, setCourses] = useState(pendingCourses);
  const [instructors, setInstructors] = useState(pendingInstructors);
  const [categories, setCategories] = useState(initialCategories);
  const [expandedCats, setExpandedCats] = useState<number[]>([1, 2]);

  const approveCourse = (id: number) => setCourses(courses.filter((c) => c.id !== id));
  const rejectCourse = (id: number) => setCourses(courses.filter((c) => c.id !== id));
  const approveInstructor = (id: number) => setInstructors(instructors.filter((i) => i.id !== id));
  const rejectInstructor = (id: number) => setInstructors(instructors.filter((i) => i.id !== id));

  const toggleCat = (id: number) => {
    setExpandedCats(expandedCats.includes(id) ? expandedCats.filter((c) => c !== id) : [...expandedCats, id]);
  };

  return (
    <div className="p-8 font-['Poppins',sans-serif]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[26px] text-[#242730]" style={{ fontWeight: 700 }}>Admin Portal</h1>
          <p className="text-[#959ba5] text-[14px]">Manage content, instructors, and platform categories</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl" style={{ background: "rgba(245,158,11,0.1)" }}>
            <Clock className="w-4 h-4 text-amber-500" />
            <span className="text-amber-600 text-[14px]" style={{ fontWeight: 500 }}>{courses.length + instructors.length} Pending Reviews</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        {[
          { label: "Pending Courses", value: courses.length.toString(), icon: BookOpen, gradient: "linear-gradient(135deg, #fcd34d, #f59e0b)" },
          { label: "Pending Instructors", value: instructors.length.toString(), icon: User, gradient: "linear-gradient(135deg, #c4b5fd, #8b5cf6)" },
          { label: "Total Categories", value: categories.length.toString(), icon: FolderTree, gradient: "linear-gradient(135deg, #93c5fd, #3b82f6)" },
          { label: "Approved Today", value: "12", icon: CheckCircle, gradient: "linear-gradient(135deg, #6ee7b7, #10b981)" },
        ].map((stat, i) => (
          <div key={i} className="rounded-[24px] p-5" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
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
          { key: "courses" as const, label: "Course Review", count: courses.length },
          { key: "instructors" as const, label: "Instructor CVs", count: instructors.length },
          { key: "categories" as const, label: "Categories" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2 rounded-xl text-[14px] transition flex items-center gap-2 ${
              activeTab === tab.key ? "bg-white text-[#242730]" : "text-[#959ba5] hover:text-[#242730]"
            }`}
            style={activeTab === tab.key ? { boxShadow: "0 2px 8px rgba(63,39,102,0.08)", fontWeight: 600 } : { fontWeight: 500 }}
          >
            {tab.label}
            {"count" in tab && tab.count !== undefined && tab.count > 0 && (
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] text-white" style={{ background: "linear-gradient(135deg, #f59e0b, #ef4444)", fontWeight: 600 }}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Course Review */}
      {activeTab === "courses" && (
        <div className="flex flex-col gap-4">
          {courses.length === 0 ? (
            <div className="text-center py-16 rounded-[24px]" style={{ background: "rgba(255,255,255,0.7)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
              <p className="text-[#242730] text-[18px]" style={{ fontWeight: 600 }}>All caught up!</p>
              <p className="text-[#959ba5] text-[14px]">No pending course reviews.</p>
            </div>
          ) : (
            courses.map((course) => (
              <div
                key={course.id}
                className="rounded-[24px] p-5 flex gap-5"
                style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}
              >
                <div className="w-[200px] h-[130px] rounded-2xl overflow-hidden shrink-0">
                  <ImageWithFallback src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-[#242730] text-[18px]" style={{ fontWeight: 600 }}>{course.title}</h3>
                      <p className="text-[#959ba5] text-[13px]">by {course.instructor} &bull; Submitted {course.submitted}</p>
                    </div>
                    <span className="px-3 py-1 rounded-lg text-[12px] text-amber-600" style={{ background: "rgba(245,158,11,0.1)", fontWeight: 500 }}>
                      Pending Review
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mb-4 text-[#959ba5] text-[13px]">
                    <span>{course.category}</span>
                    <span>&bull;</span>
                    <span>{course.lessons} lessons</span>
                    <span>&bull;</span>
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] text-[#959ba5] border border-black/10 hover:bg-black/5 transition" style={{ fontWeight: 500 }}>
                      <Eye className="w-4 h-4" /> Preview
                    </button>
                    <button
                      onClick={() => approveCourse(course.id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] text-white transition-transform hover:scale-105"
                      style={{ background: "linear-gradient(135deg, #6ee7b7, #10b981)", fontWeight: 500 }}
                    >
                      <CheckCircle className="w-4 h-4" /> Approve
                    </button>
                    <button
                      onClick={() => rejectCourse(course.id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] text-red-500 border border-red-200 hover:bg-red-50 transition"
                      style={{ fontWeight: 500 }}
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Instructor CVs */}
      {activeTab === "instructors" && (
        <div className="rounded-[24px] overflow-hidden" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
          {instructors.length === 0 ? (
            <div className="text-center py-16">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
              <p className="text-[#242730] text-[18px]" style={{ fontWeight: 600 }}>All caught up!</p>
              <p className="text-[#959ba5] text-[14px]">No pending instructor applications.</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-black/5">
                  {["Applicant", "Expertise", "Experience", "Submitted", "Actions"].map((h) => (
                    <th key={h} className="text-left px-6 py-4 text-[#959ba5] text-[12px] uppercase tracking-wider" style={{ fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {instructors.map((inst) => (
                  <tr key={inst.id} className="border-b border-black/5 hover:bg-violet-50/20 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[12px] text-white" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600 }}>
                          {inst.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-[#242730] text-[14px]" style={{ fontWeight: 500 }}>{inst.name}</p>
                          <p className="text-[#959ba5] text-[12px]">{inst.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-lg text-[12px] text-violet-600" style={{ background: "rgba(139,92,246,0.1)", fontWeight: 500 }}>
                        {inst.expertise}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#242730] text-[14px]">{inst.experience}</td>
                    <td className="px-6 py-4 text-[#959ba5] text-[13px]">{inst.submitted}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#959ba5] hover:bg-black/5 transition">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => approveInstructor(inst.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-50 transition"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => rejectInstructor(inst.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 transition"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Category Management */}
      {activeTab === "categories" && (
        <div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.06)" }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[#242730] text-[18px]" style={{ fontWeight: 600 }}>Category Tree</h3>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-[13px]" style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 500 }}>
              <Plus className="w-4 h-4" /> Add Category
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {categories.map((cat) => (
              <div key={cat.id}>
                <button
                  onClick={() => toggleCat(cat.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-violet-50/30 transition text-left"
                >
                  {expandedCats.includes(cat.id) ? (
                    <ChevronDown className="w-4 h-4 text-[#959ba5]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#959ba5]" />
                  )}
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(139,92,246,0.1)" }}>
                    <cat.icon className="w-4 h-4 text-violet-500" />
                  </div>
                  <span className="flex-1 text-[#242730] text-[15px]" style={{ fontWeight: 600 }}>{cat.name}</span>
                  <span className="text-[#959ba5] text-[13px]">{cat.children?.length || 0} subcategories</span>
                  <div className="flex gap-1 ml-2">
                    <button className="w-7 h-7 rounded-lg flex items-center justify-center text-[#959ba5] hover:text-violet-500 hover:bg-violet-50 transition">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-7 h-7 rounded-lg flex items-center justify-center text-[#959ba5] hover:text-red-500 hover:bg-red-50 transition">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </button>
                {expandedCats.includes(cat.id) && cat.children && (
                  <div className="ml-11 flex flex-col gap-0.5 mt-0.5">
                    {cat.children.map((sub) => (
                      <div key={sub.id} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-violet-50/20 transition">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(139,92,246,0.05)" }}>
                          <sub.icon className="w-3.5 h-3.5 text-violet-400" />
                        </div>
                        <span className="flex-1 text-[#242730] text-[14px]">{sub.name}</span>
                        <div className="flex gap-1">
                          <button className="w-6 h-6 rounded-md flex items-center justify-center text-[#959ba5] hover:text-violet-500 transition">
                            <Pencil className="w-3 h-3" />
                          </button>
                          <button className="w-6 h-6 rounded-md flex items-center justify-center text-[#959ba5] hover:text-red-500 transition">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <button className="flex items-center gap-2 px-4 py-2 text-[13px] text-violet-400 hover:text-violet-600 transition">
                      <Plus className="w-3.5 h-3.5" /> Add subcategory
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

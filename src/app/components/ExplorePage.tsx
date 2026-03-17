import { useState } from "react";
import { Search, Star, Clock, Users, Heart, Filter, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = ["All", "Development", "Design", "Data Science", "Business", "Photography", "Marketing"];

const courses = [
  {
    id: 1, title: "React Masterclass 2026", instructor: "Sarah Chen",
    rating: 4.8, students: 2450, duration: "28h", price: 49.99,
    image: "https://images.unsplash.com/photo-1759884248009-92c5e957708e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMGNvdXJzZXxlbnwxfHx8fDE3NzM3MjEzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Development",
    gradient: "linear-gradient(135deg, #c4b5fd, #8b5cf6)",
  },
  {
    id: 2, title: "UI/UX Design Fundamentals", instructor: "Mike Torres",
    rating: 4.7, students: 1830, duration: "22h", price: 39.99,
    image: "https://images.unsplash.com/photo-1646038572815-43fe759e459b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZCUyMHB1cnBsZXxlbnwxfHx8fDE3NzM3MjEzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Design",
    gradient: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
  },
  {
    id: 3, title: "Python for Data Science", instructor: "Anna Kim",
    rating: 4.9, students: 3200, duration: "35h", price: 59.99,
    image: "https://images.unsplash.com/photo-1771408427146-09be9a1d4535?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMHN0dWRlbnQlMjBsYXB0b3B8ZW58MXx8fHwxNzczNjA1NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Data Science",
    gradient: "linear-gradient(135deg, #a1ffce, #6ec6ff)",
  },
  {
    id: 4, title: "Digital Marketing Strategy", instructor: "David Park",
    rating: 4.6, students: 1200, duration: "18h", price: 34.99,
    image: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwc2NyZWVufGVufDF8fHx8MTc3MzY2NTIyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Marketing",
    gradient: "linear-gradient(135deg, #ffecd2, #fcb69f)",
  },
  {
    id: 5, title: "Advanced TypeScript Patterns", instructor: "Mike Torres",
    rating: 4.8, students: 980, duration: "20h", price: 44.99,
    image: "https://images.unsplash.com/photo-1660463531472-a86bb8f9f48e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnN0cnVjdG9yJTIwdGVhY2hpbmd8ZW58MXx8fHwxNzczNjExNzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Development",
    gradient: "linear-gradient(135deg, #d4fc79, #96e6a1)",
  },
  {
    id: 6, title: "Business Analytics Pro", instructor: "Lisa Wang",
    rating: 4.5, students: 760, duration: "15h", price: 29.99,
    image: "https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwY29ycG9yYXRlfGVufDF8fHx8MTc3MzY1MDEzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Business",
    gradient: "linear-gradient(135deg, #c3cfe2, #f5f7fa)",
  },
];

export default function ExplorePage() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = courses.filter((c) => {
    const matchCat = selectedCat === "All" || c.category === selectedCat;
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="p-8 font-['Poppins',sans-serif]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[26px] text-[#242730]" style={{ fontWeight: 700 }}>Explore Courses</h1>
          <p className="text-[#959ba5] text-[14px]">Discover the best courses from top instructors</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 flex items-center bg-white rounded-2xl px-5 py-3" style={{ boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}>
          <Search className="w-5 h-5 text-[#959ba5] mr-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses, instructors..."
            className="flex-1 bg-transparent outline-none text-[15px] text-[#242730] placeholder:text-[#959ba5] font-['Poppins',sans-serif]"
          />
        </div>
        <button className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-[#242730] text-[14px]" style={{ boxShadow: "5px 5px 40px rgba(63,39,102,0.06)", fontWeight: 500 }}>
          <Filter className="w-4 h-4" /> Filters <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-5 py-2 rounded-full text-[14px] whitespace-nowrap transition ${
              selectedCat === cat ? "text-white" : "text-[#959ba5] hover:text-[#242730]"
            }`}
            style={{
              background: selectedCat === cat ? "linear-gradient(135deg, #a78bfa, #6366f1)" : "rgba(255,255,255,0.7)",
              boxShadow: selectedCat === cat ? "0 4px 15px rgba(99,102,241,0.3)" : "0 2px 8px rgba(63,39,102,0.04)",
              fontWeight: selectedCat === cat ? 600 : 400,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filtered.map((course) => (
          <div
            key={course.id}
            onClick={() => navigate(`/player/${course.id}`)}
            className="rounded-[24px] overflow-hidden cursor-pointer transition-all hover:scale-[1.02] hover:-translate-y-1"
            style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.08)" }}
          >
            <div className="h-[180px] relative overflow-hidden">
              <ImageWithFallback src={course.image} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.4) 100%)" }} />
              <button className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.3)", backdropFilter: "blur(10px)" }}>
                <Heart className="w-4 h-4 text-white" />
              </button>
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-lg text-white text-[12px]" style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", fontWeight: 500 }}>
                {course.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-[#242730] text-[16px] mb-1 truncate" style={{ fontWeight: 600 }}>{course.title}</h3>
              <p className="text-[#959ba5] text-[13px] mb-3">by {course.instructor}</p>
              <div className="flex items-center gap-4 text-[12px] text-[#959ba5] mb-4">
                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {course.rating}</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {course.students.toLocaleString()}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#242730] text-[20px]" style={{ fontWeight: 700 }}>${course.price}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate("/checkout"); }}
                  className="px-4 py-2 rounded-xl text-white text-[13px]"
                  style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 500 }}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

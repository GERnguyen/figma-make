import { Outlet, NavLink, useLocation } from "react-router";
import {
  Home, Compass, BookOpen, Calendar, Settings, LogOut, Rocket,
  GraduationCap, Building2, CreditCard, ShieldCheck, FileText,
  Search, Bell, MessageCircle
} from "lucide-react";
import imgAvatar from "figma:asset/52a7f5c3c9fae7631c46edfa69b573dcd13972bc.png";
import imgAvatar1 from "figma:asset/ce623c01331e494656939cd5e490202dd312c2f1.png";
import imgRocket from "figma:asset/379f774e4b65e95c68fd4f4ccdf11b7fc63f1820.png";

const mainNav = [
  { to: "/", icon: Home, label: "Dashboard" },
  { to: "/explore", icon: Compass, label: "Explore" },
  { to: "/instructor", icon: GraduationCap, label: "Instructor" },
  { to: "/b2b", icon: Building2, label: "Organization" },
];

const secondaryNav = [
  { to: "/checkout", icon: CreditCard, label: "Checkout" },
  { to: "/invoices", icon: FileText, label: "Invoices" },
  { to: "/admin", icon: ShieldCheck, label: "Admin" },
];

export default function RootLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen w-full overflow-hidden font-['Poppins',sans-serif]" style={{ background: "#F4F4F9" }}>
      {/* Sidebar */}
      <aside className="w-[260px] shrink-0 flex flex-col relative overflow-hidden" style={{ background: "rgba(30,30,46,0.92)", backdropFilter: "blur(20px)" }}>
        <div className="absolute inset-0 rounded-r-[32px]" style={{ background: "linear-gradient(180deg, rgba(30,30,46,0.95) 0%, rgba(30,30,46,0.85) 100%)" }} />

        <div className="relative z-10 flex flex-col h-full px-6 py-8">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #6ee7b7, #3b82f6)" }}>
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-white text-[18px] font-['Poppins',sans-serif]" style={{ fontWeight: 700 }}>LearnHub</span>
          </div>

          {/* Main Navigation */}
          <nav className="flex flex-col gap-1.5">
            {mainNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? "text-[#242730]"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? { background: "rgba(255,255,255,0.95)", boxShadow: "0 8px 32px rgba(63,39,102,0.15)" }
                    : {}
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[14px]" style={{ fontWeight: 500 }}>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="w-[130px] h-px bg-white/10 mx-auto my-5" />

          {/* Secondary Navigation */}
          <nav className="flex flex-col gap-1.5">
            {secondaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? "text-[#242730]"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? { background: "rgba(255,255,255,0.95)", boxShadow: "0 8px 32px rgba(63,39,102,0.15)" }
                    : {}
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[14px]" style={{ fontWeight: 500 }}>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="w-[130px] h-px bg-white/10 mx-auto my-5" />

          <nav className="flex flex-col gap-1.5">
            <button className="flex items-center gap-3 px-4 py-3 rounded-2xl text-white/60 hover:text-white hover:bg-white/5 transition-all">
              <Settings className="w-5 h-5" />
              <span className="text-[14px]" style={{ fontWeight: 500 }}>Settings</span>
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-2xl text-white/60 hover:text-white hover:bg-white/5 transition-all">
              <LogOut className="w-5 h-5" />
              <span className="text-[14px]" style={{ fontWeight: 500 }}>Log Out</span>
            </button>
          </nav>

          {/* Upgrade Card */}
          <div className="mt-auto relative rounded-3xl p-4 overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-[80px] h-[80px]">
              <img src={imgRocket} alt="" className="w-full h-full object-contain" />
            </div>
            <div className="relative z-10">
              <p className="text-white text-[15px]" style={{ fontWeight: 700 }}>Upgrade to PRO</p>
              <p className="text-[#959ba5] text-[11px] mt-1">Unlock premium features for free.</p>
              <button
                className="mt-3 px-5 py-1.5 rounded-full text-white text-[13px] transition-transform hover:scale-105"
                style={{ fontWeight: 500, background: "linear-gradient(135deg, #f472b6, #a855f7)" }}
              >
                TRY NOW
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-[72px] shrink-0 flex items-center justify-between px-8 border-b border-black/5" style={{ background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)" }}>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white rounded-full px-5 py-2.5 w-[400px]" style={{ boxShadow: "0 2px 12px rgba(63,39,102,0.06)" }}>
              <Search className="w-4 h-4 text-[#959ba5] mr-2" />
              <input
                type="text"
                placeholder="Search courses, topics..."
                className="flex-1 bg-transparent outline-none text-[14px] text-[#242730] placeholder:text-[#959ba5] font-['Poppins',sans-serif]"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center" style={{ boxShadow: "0 4px 20px rgba(63,39,102,0.08)" }}>
              <MessageCircle className="w-[18px] h-[18px] text-[#242730]" />
            </button>
            <button className="relative w-10 h-10 rounded-full bg-white flex items-center justify-center" style={{ boxShadow: "0 4px 20px rgba(63,39,102,0.08)" }}>
              <Bell className="w-[18px] h-[18px] text-[#242730]" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#738DFE] border-2 border-white" />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden ml-2 border-2 border-white" style={{ boxShadow: "0 4px 20px rgba(63,39,102,0.1)" }}>
              <div className="relative w-full h-full">
                <img src={imgAvatar} alt="User" className="w-full h-full object-cover" />
                <img src={imgAvatar1} alt="" className="absolute inset-[10%] w-[80%] h-[80%] object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

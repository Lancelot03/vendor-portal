// import VendorForm from "./components/VendorForm";
// import VendorTable from "./components/VendorTable";
// import ChatAgent from "./components/ChatAgent";

// function App() {
//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-100 font-mono">
//       {/* Header */}
//       <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
//         <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">
//           <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
//           <h1 className="text-lg font-bold tracking-widest uppercase text-slate-100">
//             Vendor Portal
//           </h1>
//         </div>
//       </header>

//       {/* Main content */}
//       <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
//         <VendorForm />
//         <VendorTable />
//         <ChatAgent />
//       </main>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import VendorForm from "./components/VendorForm";
import VendorTable from "./components/VendorTable";
import ChatAgent from "./components/ChatAgent";

type Page = "landing" | "register" | "list" | "chat";

function App() {
  const [page, setPage] = useState<Page>("landing");

  const pageLabels: Record<Page, string> = {
    landing: "Dashboard",
    register: "Register Vendor",
    list: "Vendor Directory",
    chat: "Chat Agent",
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; }
        ::placeholder { color: #4d5566; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 3px; }
      `}</style>

      {/* Sticky Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-10 py-4 border-b border-white/[0.07] bg-[#0d1117]/95 backdrop-blur-md">
        <button
          onClick={() => setPage("landing")}
          className="flex items-center gap-3 group"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="text-base font-bold tracking-tight text-slate-100" style={{ fontFamily: "'Syne', sans-serif" }}>
            Vendor Portal
          </span>
        </button>
        <div className="flex items-center gap-3">
          {page !== "landing" && (
            <button
              onClick={() => setPage("landing")}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors px-3 py-1.5 rounded-md border border-white/[0.07] hover:border-white/[0.15] bg-[#161b22]"
            >
              ← Back
            </button>
          )}
          <span className="text-xs font-medium text-slate-500 px-3 py-1.5 rounded-full border border-white/[0.07] bg-[#161b22]">
            {pageLabels[page]}
          </span>
        </div>
      </nav>

      {/* Pages */}
      {page === "landing" && <LandingPage onNavigate={setPage} />}
      {page === "register" && (
        <div className="max-w-3xl mx-auto px-8 py-12">
          <PageHeader
            eyebrow="Onboarding"
            title="Register Vendor"
            sub="Fill in the details to onboard a new vendor to the system"
          />
          <VendorForm />
        </div>
      )}
      {page === "list" && (
        <div className="max-w-5xl mx-auto px-8 py-12">
          <PageHeader
            eyebrow="Directory"
            title="Vendor Directory"
            sub="Browse and search all registered vendors"
          />
          <VendorTable />
        </div>
      )}
      {page === "chat" && (
        <div className="max-w-3xl mx-auto px-8 py-12">
          <PageHeader
            eyebrow="AI Assistant"
            title="Chat Agent"
            sub="Search vendors by name or ask questions about your directory"
          />
          <ChatAgent />
        </div>
      )}
    </div>
  );
}

function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <div className="mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-400 mb-2">{eyebrow}</p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-100 mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
        {title}
      </h1>
      <p className="text-sm text-slate-500">{sub}</p>
    </div>
  );
}

function LandingPage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const cards = [
    {
      page: "register" as Page,
      eyebrow: "Onboarding",
      title: "Register New Vendor",
      desc: "Add a new vendor with full details — GST, PAN, company code, and contact information.",
      cta: "Get started",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
          <line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>
        </svg>
      ),
      iconBg: "rgba(52,211,153,0.1)",
      iconColor: "#34d399",
      accentColor: "#34d399",
      borderHover: "rgba(52,211,153,0.3)",
    },
    {
      page: "list" as Page,
      eyebrow: "Directory",
      title: "Vendor Directory",
      desc: "Browse, search, and manage all registered vendors with status tracking and details.",
      cta: "View directory",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
        </svg>
      ),
      iconBg: "rgba(56,139,253,0.1)",
      iconColor: "#388bfd",
      accentColor: "#388bfd",
      borderHover: "rgba(56,139,253,0.3)",
    },
    {
      page: "chat" as Page,
      eyebrow: "AI Assistant",
      title: "Chat Agent",
      desc: "Search vendors in natural language. Find records, check status, or get instant summaries.",
      cta: "Open agent",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      iconBg: "rgba(210,153,34,0.1)",
      iconColor: "#d29922",
      accentColor: "#d29922",
      borderHover: "rgba(210,153,34,0.3)",
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-8 py-20">
      {/* Hero */}
      <div className="text-center mb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-5">
          Vendor Management System
        </p>
        <h1
          className="text-5xl font-extrabold tracking-tight leading-[1.08] text-slate-100 mb-5"
          style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-1.5px" }}
        >
          Manage your<br />
          <span className="text-emerald-400">vendor network</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-md mx-auto leading-relaxed">
          Register vendors, browse your directory, or use the AI agent to query vendor data instantly.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-5">
        {cards.map((c) => (
          <button
            key={c.page}
            onClick={() => onNavigate(c.page)}
            className="group text-left rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
            style={{
              background: "#161b22",
              borderColor: "rgba(255,255,255,0.07)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = c.borderHover;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)";
            }}
          >
            {/* Top accent line on hover */}
            <div
              className="w-full h-px mb-8 -mt-8 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: `linear-gradient(90deg, transparent, ${c.accentColor}, transparent)` }}
            />

            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
              style={{ background: c.iconBg, color: c.iconColor }}
            >
              {c.icon}
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500 mb-2">
              {c.eyebrow}
            </p>
            <h2
              className="text-xl font-bold text-slate-100 mb-3 tracking-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {c.title}
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed mb-7">{c.desc}</p>

            <div
              className="flex items-center gap-2 text-sm font-medium transition-all duration-200 group-hover:gap-3"
              style={{ color: c.accentColor }}
            >
              {c.cta}
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}

export default App;
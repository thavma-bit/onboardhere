import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Curriculum from "./components/Curriculum";
import Outcomes from "./components/Outcomes";
import Logistics from "./components/Logistics";
import RegistrationForm from "./components/RegistrationForm";
import FAQ from "./components/FAQ";
import AdminPanel from "./components/AdminPanel";
import { MessageSquare, ShieldCheck, Mail, MapPin, User, FileText } from "lucide-react";

export default function App() {
  const [view, setView] = useState<"landing" | "admin">("landing");

  // Hash-based routing check
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#admin") {
        setView("admin");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setView("landing");
      }
    };

    // Check on initial load
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const toggleView = () => {
    if (view === "landing") {
      window.location.hash = "admin";
    } else {
      window.location.hash = "";
    }
  };

  return (
    <div className="min-h-screen bg-[#090611] text-[#F4F2F7] font-sans selection:bg-purple-primary/30 antialiased relative">
      {/* Background Ambient Shapes (Slight blur, completely interactive-friendly) */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-deep/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[1200px] left-0 w-[300px] h-[300px] bg-orange-accent/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Header */}
      <Navbar onAdminClick={toggleView} isAdminActive={view === "admin"} />

      {/* Main Content Areas */}
      {view === "landing" ? (
        <main>
          {/* Hero with live countdown */}
          <Hero />

          {/* About Mirakle & Supervision safety */}
          <About />

          {/* Curriculum expandable visualizer */}
          <Curriculum />

          {/* What they'll walk away with */}
          <Outcomes />

          {/* Logistics, timeline & venue warning */}
          <Logistics />

          {/* Seat booking form */}
          <RegistrationForm />

          {/* FAQ Accordion */}
          <FAQ />
        </main>
      ) : (
        <main>
          <AdminPanel />
        </main>
      )}

      {/* Global Footer (Dark Slate) */}
      <footer className="bg-brand-card/70 border-t border-purple-primary/10 py-16 px-4 relative z-20">
        <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-deep to-orange-accent flex items-center justify-center font-display font-black text-xs text-white">
                OB
              </div>
              <span className="font-display font-black text-lg tracking-tight text-ink-light">
                Onboard 1.0
              </span>
            </div>
            
            <p className="font-sans text-xs text-ink-soft leading-relaxed max-w-sm">
              An independent summer technology cohort helping teens transition from passive tool consumers to active software and AI builders. Organized in Makurdi, Benue State.
            </p>

            <div className="pt-2 flex flex-col gap-2.5 text-xs text-ink-soft font-mono">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-orange-accent" />
                <span>Makurdi, Benue State, Nigeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-primary" />
                <span>thavmagaase@gmail.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-gold-accent" />
                <a href="https://wa.me/2348147722062" target="_blank" rel="noreferrer" className="hover:underline">
                  +234 814 772 2062
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Legal Disclaimers */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-ink-light flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-purple-primary" />
              <span>Refund & Attendance Terms</span>
            </h4>
            <p className="font-sans text-[11px] text-ink-soft leading-relaxed">
              All registrations are absolute and final. Fees are non-refundable under any circumstances, including student absence, scheduling conflicts, partial attendance, or withdrawal.
            </p>
            <p className="font-sans text-[11px] text-ink-soft leading-relaxed">
              Registrants must have a parent or guardian's awareness and consent to participate in this independent community bootcamp.
            </p>
          </div>

          {/* Column 3: Navigation Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-ink-light flex items-center gap-2">
              <FileText className="w-4 h-4 text-gold-accent" />
              <span>Workspace Actions</span>
            </h4>
            <ul className="text-xs font-mono text-ink-soft space-y-2">
              <li>
                <button
                  onClick={() => {
                    setView("landing");
                    window.location.hash = "";
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-purple-primary transition-colors cursor-pointer"
                >
                  Return to Home page
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setView("admin");
                    window.location.hash = "admin";
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-purple-primary transition-colors cursor-pointer"
                >
                  Admin dashboard
                </button>
              </li>
              <li className="text-[10px] text-ink-muted pt-2 border-t border-purple-primary/5">
                Ivande Miracle Gaase © 2026
              </li>
            </ul>
          </div>
        </div>

        <div className="w-full max-w-4xl mx-auto border-t border-purple-primary/5 mt-12 pt-6 text-center text-[10px] font-mono text-ink-muted">
          Onboard 1.0 is an independent summer program and holds no formal affiliation with RCN Global, Special Star Schools, or Sterling Bank.
        </div>
      </footer>
    </div>
  );
}

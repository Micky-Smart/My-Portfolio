import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  CheckCircle2,
  MapPin,
  Globe2,
  Terminal,
  Layers,
  Database,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { EASE_PREMIUM } from "@/lib/motion";

const CODE_TABS = [
  {
    id: "profile",
    label: "profile.config.js",
    icon: Terminal,
    lines: [
      { ln: "01", code: "export const developer = {", color: "text-zinc-300" },
      { ln: "02", code: '  name: "Bello Michael Oluwatimileyin",', color: "text-blue-300" },
      { ln: "03", code: '  role: "Full-Stack Developer",', color: "text-violet-300" },
      { ln: "04", code: '  location: "Nigeria",', color: "text-zinc-300" },
      { ln: "05", code: '  education: "Aptech — ADSE (2022–2025)",', color: "text-zinc-300" },
      { ln: "06", code: "  focus: [", color: "text-zinc-300" },
      { ln: "07", code: '    "Clean Frontend Architecture",', color: "text-emerald-300/90" },
      { ln: "08", code: '    "Scalable REST APIs",', color: "text-emerald-300/90" },
      { ln: "09", code: '    "Thoughtful UI & UX"', color: "text-emerald-300/90" },
      { ln: "10", code: "  ],", color: "text-zinc-300" },
      { ln: "11", code: "  remoteReady: true", color: "text-blue-400" },
      { ln: "12", code: "};", color: "text-zinc-300" },
    ],
  },
  {
    id: "stack",
    label: "stack.json",
    icon: Layers,
    lines: [
      { ln: "01", code: "{", color: "text-zinc-400" },
      { ln: "02", code: '  "frontend": ["React.js", "Tailwind CSS", "JavaScript"],', color: "text-blue-300" },
      { ln: "03", code: '  "backend": ["Node.js", "Express.js", "REST APIs"],', color: "text-violet-300" },
      { ln: "04", code: '  "databases": ["MySQL", "MongoDB", "Firebase"],', color: "text-emerald-300/90" },
      { ln: "05", code: '  "enterprise": ["Java", "Java Servlets"],', color: "text-zinc-300" },
      { ln: "06", code: '  "workflow": ["Git", "GitHub", "VS Code", "Postman"],', color: "text-zinc-300" },
      { ln: "07", code: '  "standards": {', color: "text-zinc-300" },
      { ln: "08", code: '    "responsive": "mobile-first",', color: "text-zinc-400" },
      { ln: "09", code: '    "accessibility": "semantic-html",', color: "text-zinc-400" },
      { ln: "10", code: '    "delivery": "tested-and-optimized"', color: "text-zinc-400" },
      { ln: "11", code: "  }", color: "text-zinc-300" },
      { ln: "12", code: "}", color: "text-zinc-400" },
    ],
  },
  {
    id: "api",
    label: "api.routes.js",
    icon: Database,
    lines: [
      { ln: "01", code: 'import express from "express";', color: "text-violet-300" },
      { ln: "02", code: "const router = express.Router();", color: "text-zinc-300" },
      { ln: "03", code: "", color: "text-zinc-500" },
      { ln: "04", code: 'router.get("/api/v1/health", (req, res) => {', color: "text-blue-300" },
      { ln: "05", code: "  return res.status(200).json({", color: "text-zinc-300" },
      { ln: "06", code: '    status: "operational",', color: "text-emerald-300/90" },
      { ln: "07", code: '    architecture: "full-stack",', color: "text-zinc-300" },
      { ln: "08", code: "    uptime: process.uptime()", color: "text-zinc-300" },
      { ln: "09", code: "  });", color: "text-zinc-300" },
      { ln: "10", code: "});", color: "text-blue-300" },
      { ln: "11", code: "", color: "text-zinc-500" },
      { ln: "12", code: "export default router;", color: "text-violet-300" },
    ],
  },
];

export default function Hero({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("profile");
  const currentTab = CODE_TABS.find((t) => t.id === activeTab) || CODE_TABS[0];

  const statusItems = [
    { icon: CheckCircle2, text: PERSONAL_INFO.availability[0], accent: "text-emerald-400" },
    { icon: MapPin, text: PERSONAL_INFO.availability[1], accent: "text-blue-400" },
    { icon: Globe2, text: PERSONAL_INFO.availability[2], accent: "text-violet-400" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle Architectural Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-gradient-to-b from-blue-600/[0.11] via-violet-600/[0.06] to-transparent blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-violet-600/[0.07] blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
              </span>
              <span className="text-xs font-mono tracking-[0.18em] text-zinc-300 uppercase">
                HELLO, I&apos;M MICHAEL
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_PREMIUM }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] xl:text-[4rem] font-extrabold tracking-tight text-white leading-[1.08]"
            >
              Building{" "}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Digital Experiences
              </span>{" "}
              That Make an Impact.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_PREMIUM }}
              className="max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed"
            >
              I&apos;m <span className="text-zinc-200 font-medium">Bello Michael Oluwatimileyin</span>, a
              passionate Full-Stack Developer focused on building modern, responsive, and
              scalable digital experiences through clean code and thoughtful design.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_PREMIUM }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("projects");
                }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-[0_10px_30px_-10px_rgba(59,130,246,0.55)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={PERSONAL_INFO.cvUrl}
                download={PERSONAL_INFO.cvFileName}
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-zinc-100 bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.12] hover:border-blue-500/40 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="w-4 h-4 text-blue-400 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact");
                }}
                className="group inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl text-sm font-semibold text-zinc-300 hover:text-white bg-transparent hover:bg-white/[0.05] border border-transparent hover:border-white/[0.1] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Availability & Location Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE_PREMIUM }}
              className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {statusItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="inline-flex items-center gap-2 text-sm text-zinc-400">
                    <Icon className={`w-4 h-4 shrink-0 ${item.accent}`} />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Interactive Developer Workspace Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_PREMIUM }}
            className="lg:col-span-5"
          >
            <div className="relative">
              {/* Subtle Edge Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-px rounded-2xl bg-gradient-to-br from-blue-500/25 via-white/[0.06] to-violet-500/25 blur-sm opacity-70 pointer-events-none"
              />

              <div className="relative rounded-2xl border border-white/[0.1] bg-[#0b0d14]/95 backdrop-blur-xl shadow-2xl overflow-hidden">
                {/* Editor Top Chrome */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    michael-workspace — v1.0
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    ready
                  </span>
                </div>

                {/* Interactive File Tabs */}
                <div
                  role="tablist"
                  aria-label="Developer workspace files"
                  className="flex flex-wrap items-center gap-1 px-3 pt-2.5 border-b border-white/[0.07] bg-[#090b11]"
                >
                  {CODE_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] sm:text-xs font-mono rounded-t-lg border-t border-x transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          isSelected
                            ? "bg-[#0d1019] text-zinc-100 border-white/[0.09] -mb-px pb-2.5"
                            : "bg-transparent text-zinc-500 border-transparent hover:text-zinc-300"
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-blue-400" : "text-zinc-500"}`} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Code Canvas */}
                <div className="p-5 font-mono text-xs sm:text-[13px] leading-6 bg-[#0d1019]/70 min-h-[300px]">
                  {currentTab.lines.map((line) => (
                    <div
                      key={line.ln}
                      className="flex items-start gap-4 hover:bg-white/[0.02] px-2 rounded transition-colors"
                    >
                      <span className="select-none text-zinc-600 w-5 text-right shrink-0">
                        {line.ln}
                      </span>
                      <span className={`${line.color} whitespace-pre-wrap break-all`}>
                        {line.code}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom System Strip */}
                <div className="px-5 py-3.5 border-t border-white/[0.07] bg-white/[0.02] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-zinc-400">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      Frontend + Backend
                    </span>
                    <span className="hidden sm:inline text-zinc-500">React • Node • SQL/NoSQL</span>
                  </div>
                  <span className="text-zinc-500">Clean Code &amp; Design</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

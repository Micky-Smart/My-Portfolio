import { Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolioData";

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#05060a] py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.07]">
          {/* Brand + Statement */}
          <div className="max-w-sm space-y-2.5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
              className="inline-flex items-center gap-0.5 font-display text-xl font-extrabold tracking-tight text-white"
            >
              <span>{PERSONAL_INFO.brand}</span>
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                .
              </span>
            </a>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Full-Stack Developer building modern, responsive, and scalable digital
              experiences with clean code and thoughtful design.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-10 h-10 rounded-xl border border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/[0.2] flex items-center justify-center text-zinc-300 hover:text-white transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-10 h-10 rounded-xl border border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.08] hover:border-blue-500/40 flex items-center justify-center text-zinc-300 hover:text-blue-300 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="w-10 h-10 rounded-xl border border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.08] hover:border-violet-500/40 flex items-center justify-center text-zinc-300 hover:text-violet-300 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p className="text-zinc-400 font-medium">
            Designed with purpose. Built with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}

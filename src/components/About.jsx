import { GraduationCap, Code2, Server, Lightbulb, BookOpen } from "lucide-react";
import { EDUCATION } from "@/data/portfolioData";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

const PILLARS = [
  {
    icon: Code2,
    title: "Frontend Craft",
    text: "Translating complex requirements into intuitive, responsive interfaces with React.js and Tailwind CSS.",
  },
  {
    icon: Server,
    title: "Backend Architecture",
    text: "Structuring reliable APIs, server logic, and database models with Node.js, Express.js, MySQL, and MongoDB.",
  },
  {
    icon: Lightbulb,
    title: "Problem-First Mindset",
    text: "Breaking down challenges methodically—prioritizing clarity, usability, and long-term maintainability.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    text: "Actively refining engineering fundamentals, exploring modern patterns, and improving with every build.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="More Than Just Writing Code."
          subtitle="Focused on building useful, human-centered software where engineering discipline meets clean visual craft."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative + Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal delay={0.05} className="space-y-5 text-zinc-400 text-base sm:text-[17px] leading-relaxed">
              <p>
                My interest in software development began with a desire to understand how digital
                products work beneath the surface and how thoughtful engineering can turn ideas
                into tools people genuinely enjoy using. Over time, that curiosity grew into a
                focused commitment to full-stack web development.
              </p>
              <p>
                I enjoy working across both frontend and backend layers—designing clean, responsive
                user interfaces with React.js and Tailwind CSS while building structured APIs and
                data workflows using Node.js, Express.js, MySQL, Firebase, and MongoDB.
              </p>
              <p>
                My approach to solving problems starts with clarity: understanding the real user
                need, mapping out a maintainable architecture, writing readable code, and iterating
                until the experience feels seamless. Beyond current projects, I remain committed to
                continuous learning and sharpening my engineering craft.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <Reveal
                    key={pillar.title}
                    delay={0.08 + idx * 0.05}
                    className="group p-5 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-3.5 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-zinc-100 mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{pillar.text}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Education Card / Timeline */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="rounded-2xl border border-white/[0.09] bg-[#0b0d14] p-6 sm:p-8 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-blue-500/10 to-transparent pointer-events-none"
                />

                <div className="flex items-center justify-between gap-4 mb-7">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-white/[0.1] flex items-center justify-center text-blue-400">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500">
                        Academic Foundation
                      </p>
                      <h3 className="font-display text-lg font-bold text-white">Education</h3>
                    </div>
                  </div>
                </div>

                <div className="relative pl-6 border-l border-white/[0.1] space-y-6">
                  {EDUCATION.map((item) => (
                    <div key={item.institution} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 ring-4 ring-[#0b0d14]"
                      />

                      <div className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono text-blue-300 bg-blue-500/10 border border-blue-500/20 mb-3">
                        {item.period}
                      </div>

                      <h4 className="font-display text-xl font-bold text-white leading-snug">
                        {item.credential}
                      </h4>
                      <p className="text-sm font-medium text-violet-300 mt-1">
                        {item.institution}
                      </p>

                      <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="mt-5 pt-5 border-t border-white/[0.07]">
                        <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                          Core Focus Areas
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.focusAreas.map((area) => (
                            <span
                              key={area}
                              className="px-2.5 py-1 rounded-md text-xs text-zinc-300 bg-white/[0.03] border border-white/[0.07]"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

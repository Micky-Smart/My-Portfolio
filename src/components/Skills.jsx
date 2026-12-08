import { Layout, Server, Database, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

const CATEGORY_META = {
  frontend: {
    icon: Layout,
    accent: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    dot: "bg-blue-400",
  },
  backend: {
    icon: Server,
    accent: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
    dot: "bg-violet-400",
  },
  databases: {
    icon: Database,
    accent: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/20",
    dot: "bg-indigo-400",
  },
  tools: {
    icon: Wrench,
    accent: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/20",
    dot: "bg-sky-400",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Technologies & Tools I Work With."
          subtitle="A focused, practical stack covering modern frontend interfaces, server-side APIs, database systems, and developer tooling."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const meta = CATEGORY_META[category.id] || CATEGORY_META.frontend;
            const Icon = meta.icon;

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.07}
                className="group rounded-2xl border border-white/[0.08] bg-[#0b0d14]/80 hover:bg-[#0e111a] hover:border-white/[0.15] p-6 sm:p-7 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center ${meta.bg} ${meta.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                        {category.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-mono text-zinc-500 shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] group-hover:border-white/[0.09] hover:!border-blue-500/35 hover:!bg-white/[0.05] transition-all duration-200"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dot}`} />
                        <span className="text-sm font-medium text-zinc-100 truncate">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500 shrink-0">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

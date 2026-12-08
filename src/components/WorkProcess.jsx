import { WORK_PROCESS } from "@/data/portfolioData";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export default function WorkProcess() {
  return (
    <section id="process" aria-labelledby="work-process-heading" className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#05060a]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div id="work-process-heading">
          <SectionHeader
            eyebrow="Work Process"
            title="How Ideas Become Reliable Software."
            subtitle="A structured, four-stage workflow designed to keep every build focused, maintainable, and aligned with real goals."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORK_PROCESS.map((phase, idx) => (
            <Reveal key={phase.step} delay={idx * 0.08}>
              <div className="group h-full rounded-2xl border border-white/[0.08] bg-[#0b0d14] hover:border-violet-500/35 p-6 sm:p-7 transition-all duration-300 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-sm font-semibold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                    {phase.step}
                  </span>
                  <div className="h-px flex-1 ml-4 bg-gradient-to-r from-white/[0.12] to-transparent" />
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-2.5 group-hover:text-blue-200 transition-colors">
                  {phase.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {phase.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

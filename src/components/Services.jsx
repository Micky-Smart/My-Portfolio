import { Code2, Layers, Smartphone, Workflow, Gauge, AppWindow } from "lucide-react";
import { SERVICES } from "@/data/portfolioData";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

const ICON_MAP = {
  Code2,
  Layers,
  Smartphone,
  Workflow,
  Gauge,
  AppWindow,
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Services Built Around Real Needs."
          subtitle="Focused engineering and interface execution across the web stack—from responsive UI systems to full-stack web applications."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Code2;
            return (
              <Reveal key={service.id} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl border border-white/[0.08] bg-[#0b0d14]/80 hover:bg-[#0e111a] hover:border-blue-500/35 p-6 sm:p-7 transition-all duration-300 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/10 to-violet-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.09] group-hover:border-blue-500/30 group-hover:bg-blue-500/10 flex items-center justify-center text-blue-400 transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-zinc-600 group-hover:text-zinc-400 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-2.5 group-hover:text-blue-200 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

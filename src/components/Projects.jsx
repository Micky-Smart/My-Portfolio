import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Clock,
  X,
  CheckCircle2,
  Layers,
  FolderGit2,
} from "lucide-react";
import { PROJECTS, PERSONAL_INFO } from "@/data/portfolioData";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { EASE_PREMIUM } from "@/lib/motion";

import fandomverseImg from "@/assets/projects/fandomverse.jpg";
import carenestImg from "@/assets/projects/carenest.jpg";
import smartEventImg from "@/assets/projects/smart-event.jpg";
import studentMgmtImg from "@/assets/projects/student-management.jpg";

const PROJECT_IMAGES = {
  fandomverse: fandomverseImg,
  carenest: carenestImg,
  "smart-event": smartEventImg,
  "student-management": studentMgmtImg,
};

const CATEGORIES = ["All", "Web Platform", "Healthcare", "Full-Stack Concept", "Enterprise Java"];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const displayedProjects = showAllArchive
    ? activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter)
    : PROJECTS;

  return (
    <section id="projects" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Selected Works"
            title="Selected Works."
            subtitle="A collection of projects where ideas meet execution."
          />

          <Reveal delay={0.1}>
            <button
              type="button"
              onClick={() => {
                setShowAllArchive((prev) => !prev);
                setActiveFilter("All");
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-blue-500/40 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Layers className="w-4 h-4 text-blue-400" />
              <span>{showAllArchive ? "Show Featured View" : "View All Projects"}</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </button>
          </Reveal>
        </div>

        {/* Category Filters (Revealed when View All Projects is toggled) */}
        <AnimatePresence>
          {showAllArchive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              className="overflow-hidden"
            >
              <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
                  {CATEGORIES.map((category) => {
                    const active = activeFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveFilter(category)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          active
                            ? "bg-blue-500/15 text-blue-300 border border-blue-500/30"
                            : "bg-white/[0.03] text-zinc-400 border border-white/[0.07] hover:text-zinc-200 hover:bg-white/[0.06]"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs font-mono text-zinc-500">
                  Showing {displayedProjects.length} of {PROJECTS.length} documented builds • Additional releases coming soon
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {displayedProjects.map((project, index) => {
            const imgSrc = PROJECT_IMAGES[project.imageKey];
            return (
              <Reveal key={project.id} delay={index * 0.08}>
                <article className="group h-full flex flex-col rounded-2xl border border-white/[0.08] bg-[#0b0d14] hover:border-white/[0.16] transition-all duration-300 overflow-hidden shadow-lg shadow-black/20">
                  {/* Image Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07080d] border-b border-white/[0.06]">
                    <img
                      src={imgSrc}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0b0d14] via-transparent to-transparent opacity-60"
                    />

                    {/* Top Corner Metadata */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider text-zinc-200 bg-[#07080d]/80 backdrop-blur-md border border-white/[0.1]">
                        {project.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono text-zinc-400 bg-[#07080d]/80 backdrop-blur-md border border-white/[0.08]">
                        {project.number}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs font-mono text-zinc-500 mt-1">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono text-zinc-300 bg-white/[0.035] border border-white/[0.07]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Action Bar */}
                    <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3 mt-auto">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <span
                            title="Placeholder: live URL will be added once verified"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-500 bg-white/[0.02] border border-dashed border-white/[0.1] cursor-default"
                          >
                            <Clock className="w-3 h-3 text-zinc-500" />
                            <span>Live Demo: Placeholder</span>
                          </span>
                        )}

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span
                            title="Placeholder: GitHub repository link will be added once published"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-500 bg-white/[0.02] border border-dashed border-white/[0.1] cursor-default"
                          >
                            <Github className="w-3 h-3 text-zinc-500" />
                            <span>Repo: Placeholder</span>
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1.5 py-1"
                      >
                        <span>Project Brief</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom GitHub Profile Callout */}
        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-200 shrink-0">
                <FolderGit2 className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-100">
                  Explore repositories &amp; ongoing codebases
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Project deployment URLs and public repository links are updated as releases are finalized.
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-100 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#0b0d14] shadow-2xl overflow-hidden my-auto"
            >
              <div className="relative aspect-[16/9] w-full bg-[#07080d] border-b border-white/[0.08]">
                <img
                  src={PROJECT_IMAGES[selectedProject.imageKey]}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#07080d]/85 border border-white/15 text-zinc-200 hover:text-white flex items-center justify-center backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono uppercase tracking-wider text-blue-300 bg-blue-500/10 border border-blue-500/20">
                      {selectedProject.category}
                    </span>
                    <span className="text-xs font-mono text-zinc-500">
                      Project {selectedProject.number}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                    Key Implementation Focus
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono text-zinc-200 bg-white/[0.04] border border-white/[0.08]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.025] border border-dashed border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                    <Clock className="w-4 h-4 text-violet-400 shrink-0" />
                    <span>{selectedProject.linkStatusNote}</span>
                  </div>
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 shrink-0"
                  >
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

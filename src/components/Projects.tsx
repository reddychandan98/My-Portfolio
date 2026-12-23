"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  ExternalLink,
  Layers,
  Lock,
  PlugZap,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Workflow,
  X,
} from "lucide-react";
import {
  PROJECTS_DATA,
  type ArchitectureGroup,
  type ProjectItem,
} from "@/data/portfolio";
import { SpotlightCard } from "./InteractivePrimitives";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

const ARCH_ICONS: Record<ArchitectureGroup["icon"], typeof Layers> = {
  layers: Layers,
  shield: ShieldCheck,
  database: Database,
  sparkles: Sparkles,
  plug: PlugZap,
  workflow: Workflow,
};

function ProjectPreviewBanner({ projectId }: { projectId: string }) {
  if (projectId === "mokaloads") {
    const nodes = [
      { label: "Loads", icon: Truck, tone: "emerald" },
      { label: "Trip Engine", icon: Workflow, tone: "cyan" },
      { label: "Ledger", icon: Database, tone: "emerald" },
      { label: "AI Summary", icon: Sparkles, tone: "cyan" },
    ] as const;

    return (
      <div className="relative mb-6 overflow-hidden rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.08] via-surface-muted/80 to-cyan-500/[0.08] p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70"
        />
        <div className="relative flex items-center justify-between gap-2 pb-3 font-mono text-[10px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            mokaloads · system flow
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-700 dark:text-emerald-300">
            PostGIS + Worker
          </span>
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-1.5 sm:flex-nowrap">
          {nodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <div key={node.label} className="flex flex-1 items-center gap-1.5">
                <div className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-border-subtle bg-surface/90 px-2 py-2.5 text-center shadow-sm backdrop-blur-sm">
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      node.tone === "cyan" ? "text-cyan-500" : "text-emerald-500"
                    }`}
                  />
                  <span className="font-mono text-[10px] font-medium text-foreground whitespace-nowrap">
                    {node.label}
                  </span>
                </div>
                {idx < nodes.length - 1 ? (
                  <ArrowRight className="hidden h-3 w-3 shrink-0 text-emerald-500/60 sm:block" />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const nodes = [
    { label: "Public Portal", icon: Layers, tone: "cyan" },
    { label: "RBAC Gate", icon: Lock, tone: "emerald" },
    { label: "Data Grids", icon: Users, tone: "cyan" },
    { label: "REST APIs", icon: PlugZap, tone: "emerald" },
  ] as const;

  return (
    <div className="relative mb-6 overflow-hidden rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/[0.08] via-surface-muted/80 to-emerald-500/[0.08] p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70"
      />
      <div className="relative flex items-center justify-between gap-2 pb-3 font-mono text-[10px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-cyan-500" />
          jobsetu8 · platform layers
        </span>
        <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 text-cyan-700 dark:text-cyan-300">
          JWT + Cookies
        </span>
      </div>
      <div className="relative flex flex-wrap items-center justify-between gap-1.5 sm:flex-nowrap">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          return (
            <div key={node.label} className="flex flex-1 items-center gap-1.5">
              <div className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-border-subtle bg-surface/90 px-2 py-2.5 text-center shadow-sm backdrop-blur-sm">
                <Icon
                  className={`h-3.5 w-3.5 ${
                    node.tone === "cyan" ? "text-cyan-500" : "text-emerald-500"
                  }`}
                />
                <span className="font-mono text-[10px] font-medium text-foreground whitespace-nowrap">
                  {node.label}
                </span>
              </div>
              {idx < nodes.length - 1 ? (
                <ArrowRight className="hidden h-3 w-3 shrink-0 text-cyan-500/60 sm:block" />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<number>(-1);

  const openProject = (project: ProjectItem) => {
    setModalTab(-1);
    setSelected(project);
  };

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-y border-border-subtle/70 bg-surface-muted/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Featured Projects"
            title="Production platforms I've helped engineer"
            description="Explore staging links, system flow diagrams, and click any project to inspect its architecture, security model, integrations, and AI capabilities."
          />
        </Reveal>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {PROJECTS_DATA.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1} className="h-full">
              <SpotlightCard
                spotlightColor={
                  index === 0
                    ? "rgba(16, 185, 129, 0.15)"
                    : "rgba(6, 182, 212, 0.15)"
                }
                className="gradient-border-card group flex h-full flex-col rounded-3xl border border-border-subtle bg-surface p-6 transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-emerald-500/10 sm:p-7"
              >
                <ProjectPreviewBanner projectId={project.id} />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                {/* Metric pills */}
                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-border-subtle bg-surface-muted/70 px-3 py-2.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-foreground">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 text-sm text-foreground/90">
                  {project.highlights.slice(0, 3).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-subtle bg-surface-muted/90 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-md shadow-emerald-500/20 transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture Highlights
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-muted/70 px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-emerald-500/45 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:hover:text-emerald-400"
                    >
                      Staging Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Expandable Interactive Architecture Modal */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="gradient-border-card relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-2xl"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle bg-surface-muted/70 px-6 py-5">
                <div>
                  <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    {selected.category} · Architecture Breakdown
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-xl font-semibold text-foreground sm:text-2xl"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {selected.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close architecture modal"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface text-muted transition-colors hover:border-emerald-500/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="overflow-y-auto px-6 py-6">
                <ProjectPreviewBanner projectId={selected.id} />

                <p className="text-sm leading-relaxed text-muted">
                  {selected.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-subtle bg-surface-muted px-2.5 py-1 font-mono text-[11px] font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Interactive layer switcher */}
                <div className="mt-6 flex flex-wrap gap-1.5 border-b border-border-subtle pb-3">
                  <button
                    type="button"
                    onClick={() => setModalTab(-1)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      modalTab === -1
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35"
                        : "text-muted hover:text-foreground border border-transparent"
                    }`}
                  >
                    All Layers
                  </button>
                  {selected.architecture.map((group, idx) => (
                    <button
                      key={group.title}
                      type="button"
                      onClick={() => setModalTab(idx)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                        modalTab === idx
                          ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/35"
                          : "text-muted hover:text-foreground border border-transparent"
                      }`}
                    >
                      {group.title.split("&")[0].trim()}
                    </button>
                  ))}
                </div>

                <div className="mt-5 space-y-4">
                  {(modalTab === -1
                    ? selected.architecture
                    : [selected.architecture[modalTab] ?? selected.architecture[0]]
                  ).map((group) => {
                    const Icon = ARCH_ICONS[group.icon];
                    return (
                      <motion.div
                        key={group.title}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4 sm:p-5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                            <Icon className="h-4 w-4" />
                          </span>
                          <h4 className="text-sm font-semibold text-foreground">
                            {group.title}
                          </h4>
                        </div>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
                          {group.points.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Modal footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-surface-muted/50 px-6 py-4">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
                >
                  Open {selected.liveLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-surface-muted"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Database,
  LayoutTemplate,
  PlugZap,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  ENGINEERING_PRACTICES,
  SKILL_CATEGORIES,
  type SkillCategory,
} from "@/data/portfolio";
import { SpotlightCard } from "./InteractivePrimitives";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

const CATEGORY_ICONS: Record<SkillCategory["icon"], typeof Code2> = {
  sparkles: Sparkles,
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  plug: PlugZap,
  shield: ShieldCheck,
  wrench: Wrench,
};

type FilterKey = "all" | "ai" | "fullstack" | "data-security" | "apis-tools";

const FILTER_TABS: { key: FilterKey; label: string; ids: string[] | null }[] = [
  { key: "all", label: "All Skills", ids: null },
  { key: "ai", label: "AI & LLM", ids: ["ai"] },
  { key: "fullstack", label: "Full-Stack", ids: ["languages", "frontend", "backend"] },
  { key: "data-security", label: "Data & Security", ids: ["databases", "security"] },
  { key: "apis-tools", label: "APIs & Tools", ids: ["apis", "tools"] },
];

export function Skills() {
  const [activeTab, setActiveTab] = useState<FilterKey>("all");

  const currentTab = FILTER_TABS.find((tab) => tab.key === activeTab) ?? FILTER_TABS[0];
  const visibleCategories = currentTab.ids
    ? SKILL_CATEGORIES.filter((cat) => currentTab.ids!.includes(cat.id))
    : SKILL_CATEGORIES;

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-y border-border-subtle/70 bg-surface-muted/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="Technical Skills"
              title="Tools & technologies I build with"
              description="A full-stack toolkit spanning modern .NET and Next.js engineering, relational/geospatial data modeling, application security, and applied AI workflows."
            />
          </Reveal>

          {/* Interactive filter tabs */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter technical skills"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border-subtle bg-surface/90 p-1.5 shadow-sm backdrop-blur-sm"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 ${
                      isActive
                        ? "text-slate-950"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="skillsFilterPill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-sm shadow-emerald-500/25"
                      />
                    ) : null}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div
          layout
          className={`mt-10 grid gap-5 sm:grid-cols-2 ${
            visibleCategories.length === 1
              ? "lg:grid-cols-1 max-w-2xl"
              : visibleCategories.length === 2
                ? "lg:grid-cols-2"
                : visibleCategories.length === 3
                  ? "lg:grid-cols-3"
                  : "lg:grid-cols-4"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.icon];
              const isCyan = category.accent === "cyan";
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <SpotlightCard
                    spotlightColor={
                      isCyan
                        ? "rgba(6, 182, 212, 0.16)"
                        : "rgba(16, 185, 129, 0.16)"
                    }
                    className={`flex h-full flex-col rounded-2xl border border-border-subtle bg-surface p-5 transition-all hover:-translate-y-1 hover:shadow-xl ${
                      isCyan
                        ? "hover:border-cyan-500/45 hover:shadow-cyan-500/10"
                        : "hover:border-emerald-500/45 hover:shadow-emerald-500/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            isCyan
                              ? "border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                              : "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="text-sm font-semibold leading-snug text-foreground">
                          {category.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] text-muted">
                        {category.items.length}
                      </span>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={category.title}>
                      {category.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-border-subtle bg-surface-muted/85 px-2.5 py-1 text-xs font-medium text-foreground/90 transition-colors hover:border-emerald-500/40"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-wrap items-center gap-2.5 rounded-2xl border border-border-subtle bg-surface/90 px-5 py-4 backdrop-blur-sm">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Engineering Practices:
            </span>
            {ENGINEERING_PRACTICES.map((practice) => (
              <span
                key={practice}
                className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-200"
              >
                {practice}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

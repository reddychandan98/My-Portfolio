import { ArrowUpRight, Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_DATA } from "@/data/portfolio";
import { SpotlightCard } from "./InteractivePrimitives";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Experience"
            title="Career timeline"
            description="Three years of shipping production web platforms across logistics, marketplace operations, and recruitment SaaS."
          />
        </Reveal>

        <div className="relative mt-12">
          {/* Vertical rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 w-px bg-gradient-to-b from-emerald-500/60 via-cyan-500/35 to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {EXPERIENCE_DATA.map((item, index) => (
              <Reveal key={`${item.role}-${item.period}`} delay={index * 0.1}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 left-[10px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:left-[18px] ${
                      item.current
                        ? "border-emerald-400 bg-emerald-500 shadow-[0_0_16px_rgba(16,185,129,0.65)]"
                        : "border-cyan-400/80 bg-surface"
                    }`}
                  />

                  <SpotlightCard
                    spotlightColor={
                      item.current
                        ? "rgba(16, 185, 129, 0.14)"
                        : "rgba(6, 182, 212, 0.14)"
                    }
                    className="rounded-2xl border border-border-subtle bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 sm:p-7"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-semibold text-foreground">
                            {item.role}
                          </h3>
                          {item.current ? (
                            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                              Current
                            </span>
                          ) : null}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
                          >
                            <Briefcase className="h-3.5 w-3.5" />
                            {item.company}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <div className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-muted px-3 py-1.5 font-mono text-xs text-muted">
                        <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                        {item.period}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/90">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-surface-muted/80 px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

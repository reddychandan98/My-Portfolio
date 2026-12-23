import { Award, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_DATA } from "@/data/portfolio";
import { SpotlightCard } from "./InteractivePrimitives";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section id="education" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Education"
            title="Academic foundation"
            description="Computer science and quantitative training that underpins my engineering approach."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {EDUCATION_DATA.map((item, index) => (
            <Reveal key={item.institution} delay={index * 0.08}>
              <SpotlightCard
                spotlightColor={
                  index === 0
                    ? "rgba(16, 185, 129, 0.14)"
                    : "rgba(6, 182, 212, 0.14)"
                }
                className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-surface p-6 transition-all hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      index === 0
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <Award className="h-3.5 w-3.5" />
                    GPA: {item.gpa}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-foreground/85">
                  {item.institution}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                  {item.location}
                </p>

                <p className="mt-4 border-t border-border-subtle pt-4 text-sm leading-relaxed text-muted">
                  {item.highlight}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

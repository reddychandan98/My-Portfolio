import { Database, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { ABOUT_DATA, type AboutPillar } from "@/data/portfolio";
import { SpotlightCard } from "./InteractivePrimitives";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

const PILLAR_ICONS: Record<AboutPillar["icon"], typeof Layers> = {
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  shield: ShieldCheck,
};

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              index="01"
              eyebrow={ABOUT_DATA.eyebrow}
              title={ABOUT_DATA.title}
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_DATA.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              const isCyan = index % 2 === 1;
              return (
                <Reveal key={pillar.title} delay={index * 0.07}>
                  <SpotlightCard
                    spotlightColor={
                      isCyan
                        ? "rgba(6, 182, 212, 0.16)"
                        : "rgba(16, 185, 129, 0.16)"
                    }
                    className={`group h-full rounded-2xl border border-border-subtle bg-surface p-5 transition-all hover:-translate-y-1 hover:shadow-xl ${
                      isCyan
                        ? "hover:border-cyan-500/40 hover:shadow-cyan-500/10"
                        : "hover:border-emerald-500/40 hover:shadow-emerald-500/10"
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isCyan
                          ? "border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                          : "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

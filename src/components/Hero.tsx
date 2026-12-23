import Image from "next/image";
import { ArrowRight, Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import {
  HERO_DATA,
  IMPACT_STATS,
  MARQUEE_STACK,
  SITE_CONFIG,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import {
  AnimatedCounter,
  SpotlightCard,
  TechMarquee,
} from "./InteractivePrimitives";
import { Reveal } from "./MotionPrimitives";
import { GitHubIcon, LinkedInIcon, VercelIcon } from "./SocialIcons";

export function Hero() {
  return (
    <>
      <section
        id="top"
        className="relative overflow-hidden border-b border-border-subtle/70 pt-14 pb-16 sm:pt-20 sm:pb-24"
      >
        {/* Ambient drifting aurora meshes */}
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -top-32 left-[8%] -z-10 h-[420px] w-[420px] rounded-full bg-emerald-500/18 blur-[110px] dark:bg-emerald-500/22"
        />
        <div
          aria-hidden="true"
          className="animate-aurora-alt pointer-events-none absolute top-10 right-[6%] -z-10 h-[380px] w-[380px] rounded-full bg-cyan-500/16 blur-[110px] dark:bg-cyan-500/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_42%,transparent_80%)]"
        />

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal immediate y={14}>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 shadow-sm shadow-emerald-500/10 backdrop-blur-sm dark:text-emerald-300">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {HERO_DATA.availability}
                </div>
              </Reveal>

              <Reveal immediate delay={0.08} y={18}>
                <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
                  {HERO_DATA.headlinePrefix}{" "}
                  <span className="text-gradient block sm:inline">
                    {HERO_DATA.headlineName}
                  </span>
                </h1>
              </Reveal>

              <Reveal immediate delay={0.16} y={18}>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                  {HERO_DATA.subheadline}
                </p>
              </Reveal>

              <Reveal immediate delay={0.24} y={18}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={HERO_DATA.primaryCta.href}
                    className="btn-shimmer group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:shadow-emerald-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {HERO_DATA.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href={HERO_DATA.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface/80 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/45 hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                  >
                    {HERO_DATA.secondaryCta.label}
                  </a>
                </div>
              </Reveal>

              <Reveal immediate delay={0.32} y={16}>
                <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted">
                  <div className="flex items-center gap-2">
                    <a
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface/80 text-muted backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/45 hover:text-emerald-600 dark:hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                    >
                      <GitHubIcon className="h-[18px] w-[18px]" />
                    </a>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface/80 text-muted backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-cyan-500/45 hover:text-cyan-600 dark:hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/60"
                    >
                      <LinkedInIcon className="h-[18px] w-[18px]" />
                    </a>
                    <a
                      href={SOCIAL_LINKS.vercel}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Vercel projects"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface/80 text-muted backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                    >
                      <VercelIcon className="h-[15px] w-[15px]" />
                    </a>
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      aria-label="Send email"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface/80 text-muted backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/45 hover:text-emerald-600 dark:hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                    >
                      <Mail className="h-[18px] w-[18px]" />
                    </a>
                  </div>
                  <span
                    className="hidden h-5 w-px bg-border-subtle sm:inline-block"
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    {SOCIAL_LINKS.location}
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Upgraded Glass Profile & Showcase Card */}
            <Reveal immediate delay={0.18} y={24} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Floating accent chips (desktop) */}
                <div
                  aria-hidden="true"
                  className="animate-float-slow pointer-events-none absolute -top-4 -left-5 z-20 hidden items-center gap-1.5 rounded-full border border-emerald-500/35 bg-surface/95 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-700 shadow-lg shadow-emerald-500/10 backdrop-blur-md xl:inline-flex dark:text-emerald-300"
                >
                  <Sparkles className="h-3 w-3 text-emerald-500" />
                  Claude &amp; RAG
                </div>
                <div
                  aria-hidden="true"
                  className="animate-float-slower pointer-events-none absolute -right-4 bottom-24 z-20 hidden items-center gap-1.5 rounded-full border border-cyan-500/35 bg-surface/95 px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-700 shadow-lg shadow-cyan-500/10 backdrop-blur-md xl:inline-flex dark:text-cyan-300"
                >
                  <ShieldCheck className="h-3 w-3 text-cyan-500" />
                  Passkey MFA
                </div>

                <SpotlightCard
                  spotlightColor="rgba(16, 185, 129, 0.16)"
                  className="gradient-border-card rounded-3xl border border-border-subtle bg-surface/85 p-6 shadow-2xl shadow-slate-950/15 backdrop-blur-xl dark:shadow-black/60"
                >
                  <div className="flex flex-col items-center border-b border-border-subtle pb-5 text-center">
                    <div className="relative">
                      {/* Slowly rotating gradient aura ring */}
                      <div
                        aria-hidden="true"
                        className="animate-spin-slow absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,#10b981,#06b6d4,transparent,#34d399,#10b981)] opacity-75 blur-[2px]"
                      />
                      <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-surface bg-surface-muted shadow-xl sm:h-40 sm:w-40">
                        <Image
                          src={SITE_CONFIG.avatar}
                          alt={`${SITE_CONFIG.name} profile photo`}
                          width={160}
                          height={160}
                          priority
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        title="Open to work"
                        className="absolute right-2.5 bottom-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-surface bg-emerald-500 shadow-md"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                      </span>
                    </div>

                    <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                      {SITE_CONFIG.name}
                    </h2>
                    <p className="mt-0.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                      {SITE_CONFIG.role} · {SOCIAL_LINKS.location}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {HERO_DATA.snapshot.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-border-subtle bg-surface-muted/70 p-3.5 transition-all hover:border-emerald-500/40 hover:bg-surface-muted"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">
                          {item.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted">{item.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/5 to-emerald-500/10 px-4 py-2.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                    <span className="text-muted">$</span>
                    <span>
                      shipping <strong className="font-semibold">freight SaaS</strong>,{" "}
                      <strong className="font-semibold">portals</strong> &amp;{" "}
                      <strong className="font-semibold">LLM apps</strong>
                    </span>
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          </div>

          {/* Animated Impact Stats Strip */}
          <Reveal delay={0.38} y={16}>
            <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {IMPACT_STATS.map((stat, idx) => (
                <SpotlightCard
                  key={stat.label}
                  spotlightColor={
                    idx % 2 === 0
                      ? "rgba(16, 185, 129, 0.14)"
                      : "rgba(6, 182, 212, 0.14)"
                  }
                  className="rounded-2xl border border-border-subtle bg-surface/75 p-4 backdrop-blur-sm transition-colors hover:border-emerald-500/35 sm:p-5"
                >
                  <p className="text-gradient text-3xl font-bold tracking-tight sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {stat.detail}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <TechMarquee items={MARQUEE_STACK} />
    </>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { ScrollProgressBar } from "./InteractivePrimitives";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 16);

      if (scrollY < 140) {
        setActiveId("");
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? "");
        return;
      }

      // Pick the last section whose top has passed the upper reading line
      const triggerY = Math.min(180, window.innerHeight * 0.28);
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    setActiveId(id);

    if (!id || id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "#top");
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const headerHeight = 64;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerHeight
    );
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border-subtle bg-background/80 backdrop-blur-xl shadow-sm shadow-slate-950/5 dark:shadow-black/25"
          : "border-b border-transparent bg-background/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(event) => scrollToSection(event, "")}
          className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 rounded-lg"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-full border border-emerald-500/40 bg-surface-muted transition-transform group-hover:scale-105">
            <Image
              src={SITE_CONFIG.avatar}
              alt={SITE_CONFIG.shortName}
              width={32}
              height={32}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {SITE_CONFIG.shortName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => scrollToSection(event, id)}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 ${
                  isActive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="activeNavDot"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={SITE_CONFIG.resumePath}
            download={SITE_CONFIG.resumeDownloadName}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition-all hover:border-emerald-500/60 hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:text-emerald-300"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface/80 text-muted transition-colors hover:text-foreground md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-slate-950/35 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-40 border-b border-t border-border-subtle bg-surface/95 shadow-2xl shadow-slate-950/20 backdrop-blur-xl md:hidden dark:shadow-black/50"
            >
              <nav
                aria-label="Mobile navigation"
                className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4"
              >
                {NAV_ITEMS.map((item) => {
                  const id = item.href.replace("#", "");
                  const isActive = activeId === id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(event) => scrollToSection(event, id)}
                      className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "text-muted hover:bg-surface-muted hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeDownloadName}
                  onClick={handleNavClick}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </nav>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
      <ScrollProgressBar />
    </header>
  );
}

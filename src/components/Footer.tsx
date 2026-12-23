import { ArrowUp, Mail } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, VercelIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-background py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted sm:flex-row sm:px-8">
        <p className="text-center sm:text-left">
          © {SITE_CONFIG.copyrightYear}{" "}
          <span className="font-medium text-foreground">{SITE_CONFIG.name}</span>.
          Built with Next.js, TypeScript &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-2">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-muted transition-colors hover:border-emerald-500/40 hover:text-foreground"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-muted transition-colors hover:border-cyan-500/40 hover:text-foreground"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={SOCIAL_LINKS.vercel}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vercel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-muted transition-colors hover:border-foreground/40 hover:text-foreground"
          >
            <VercelIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            aria-label="Email"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-muted transition-colors hover:border-emerald-500/40 hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-muted transition-colors hover:border-emerald-500/40 hover:text-emerald-500"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

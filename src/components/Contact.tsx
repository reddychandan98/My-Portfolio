"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";
import { GitHubIcon, LinkedInIcon, VercelIcon } from "./SocialIcons";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Fallback for older browsers / denied clipboard permission
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopiedField(field);
        window.setTimeout(() => {
          setCopiedField((prev) => (prev === field ? null : prev));
        }, 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please write a short message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setForm({ name: "", email: "", message: "" });
  };

  const buildMailtoHref = (payload: FormState) => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${payload.name}`);
    const body = encodeURIComponent(
      `Hi Chandan,\n\n${payload.message}\n\nBest regards,\n${payload.name}\n${payload.email}`
    );
    return `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border-subtle/70 bg-surface-muted/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Contact"
            title="Let's build something reliable together"
            description="Open to full-stack and AI-enabled software developer roles, interesting product challenges, and engineering collaborations."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct contact details */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-4">
              {/* Click-to-copy Email */}
              <button
                type="button"
                onClick={() => handleCopy(SOCIAL_LINKS.email, "email")}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 text-left transition-all hover:border-emerald-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Email (Click to copy)
                    </p>
                    <p className="truncate text-sm font-semibold text-foreground sm:text-base">
                      {SOCIAL_LINKS.email}
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-muted transition-colors group-hover:text-emerald-500">
                  {copiedField === "email" ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </span>
              </button>

              {/* Click-to-copy Phone */}
              <button
                type="button"
                onClick={() => handleCopy(SOCIAL_LINKS.phone, "phone")}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 text-left transition-all hover:border-cyan-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/60"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Phone (Click to copy)
                    </p>
                    <p className="truncate text-sm font-semibold text-foreground sm:text-base">
                      +91 {SOCIAL_LINKS.phone}
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-muted transition-colors group-hover:text-cyan-500">
                  {copiedField === "phone" ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </span>
              </button>

              {/* Location & Socials */}
              <div className="rounded-2xl border border-border-subtle bg-surface p-5">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="h-4 w-4 text-emerald-500" />
                  <span>Based in {SOCIAL_LINKS.location}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-400"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={SOCIAL_LINKS.vercel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                  >
                    <VercelIcon className="h-3.5 w-3.5" />
                    Vercel
                  </a>
                </div>
              </div>

              {copiedField ? (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-xs text-emerald-600 dark:text-emerald-400"
                >
                  ✓ {copiedField === "email" ? "Email address" : "Phone number"}{" "}
                  copied to clipboard.
                </p>
              ) : null}
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="gradient-border-card rounded-3xl border border-border-subtle bg-surface p-6 shadow-xl shadow-slate-950/5 sm:p-8 dark:shadow-black/30">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start gap-4 py-4"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Message ready to send, {submitted.name}!
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Your message has been validated. Since this site is deployed
                      statically, click below to open it pre-filled in your email
                      client and send it directly to{" "}
                      <span className="font-medium text-foreground">
                        {SOCIAL_LINKS.email}
                      </span>
                      .
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="rounded-xl border border-border-subtle bg-surface-muted px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-emerald-500/40"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-foreground"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) => {
                          setForm((prev) => ({
                            ...prev,
                            name: event.target.value,
                          }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-muted/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-emerald-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-emerald-500/25"
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-rose-500"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) => {
                          setForm((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-muted/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-emerald-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-emerald-500/25"
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-rose-500"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(event) => {
                        setForm((prev) => ({
                          ...prev,
                          message: event.target.value,
                        }));
                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Tell me about the role, project, or opportunity..."
                      className="mt-1.5 w-full resize-y rounded-xl border border-border-subtle bg-surface-muted/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-emerald-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-emerald-500/25"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-rose-500"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:shadow-emerald-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

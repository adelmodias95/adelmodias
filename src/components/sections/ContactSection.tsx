"use client";

import { useState, type ComponentProps } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { FadeIn } from "@/components/MotionPrimitives";

function GithubIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable fallback
      const input = document.createElement("input");
      input.value = profile.socials.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const socialItems = [
    {
      label: "GitHub",
      value: profile.socials.githubHandle,
      href: profile.socials.github,
      icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      value: profile.socials.linkedinHandle,
      href: profile.socials.linkedin,
      icon: LinkedinIcon,
    },
  ];

  return (
    <section id="contato" className="bg-surface-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="rounded-3xl border border-border bg-surface p-7 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow="Contato"
                  title="Vamos conversar sobre o seu próximo projeto"
                  description="Aberto para oportunidades full stack, consultorias técnicas e desenvolvimento de sistemas sob medida."
                />

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-bg px-4 py-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${profile.socials.email}`}
                      className="truncate font-mono text-sm text-fg transition-colors hover:text-accent"
                    >
                      {profile.socials.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className={`no-print inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                      copied
                        ? "border-accent/50 bg-accent-soft text-accent"
                        : "border-border bg-surface text-fg hover:border-border-strong hover:bg-surface-muted"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copiar e-mail
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid gap-3 lg:col-span-6">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-border bg-bg px-5 py-4 transition-colors hover:border-border-strong hover:bg-surface-muted/60"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-fg-secondary transition-colors group-hover:border-accent/40 group-hover:text-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-fg">
                            {item.label}
                          </p>
                          <p className="truncate font-mono text-xs text-fg-muted">
                            {item.value}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

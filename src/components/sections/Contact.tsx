"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { profile, socials } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard is blocked
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="contact-panel relative overflow-hidden rounded-3xl border border-line bg-surface/85 p-8 backdrop-blur-sm sm:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="bg-hero-glow pointer-events-none absolute inset-0 opacity-75"
            />
            <div aria-hidden="true" className="bg-arch-grid pointer-events-none absolute inset-0 opacity-70" />
            <div aria-hidden="true" className="contact-orb pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full" />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs tracking-widest text-accent uppercase">
                  06 · Contact
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl">
                  {profile.contact.title[0]}{" "}
                  <span className="text-gradient-brand block">
                    {profile.contact.title[1]}
                  </span>
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                  {profile.contact.text} Reach out anytime by email or connect on GitHub and
                  LinkedIn.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{profile.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-subtle"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-line bg-paper/90 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong"
                  >
                    <div>
                      <p className="font-display text-base font-semibold text-ink">
                        {social.label}
                      </p>
                      {social.handle && (
                        <p className="mt-0.5 font-mono text-xs text-muted">{social.handle}</p>
                      )}
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors group-hover:border-line-strong group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

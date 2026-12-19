"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";

const roles = [
  "Backend & Django Engineer",
  "AWS Certified Solutions Architect",
  "Kubernetes & DevOps Engineer",
  "Governed AI (MCP) Systems Builder",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [charCount, setCharCount] = React.useState(roles[0].length);
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const currentRole = roles[roleIndex];
    let delay = deleting ? 45 : 85;

    if (!deleting && charCount === currentRole.length) {
      delay = 1900;
    } else if (deleting && charCount === 0) {
      delay = 300;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < currentRole.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((idx) => (idx + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, roleIndex]);

  const displayedRole = roles[roleIndex].slice(0, charCount);

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-78px)] items-center justify-center overflow-hidden bg-[#060606] py-20 text-center text-white"
    >
      {/* Subtle architectural backdrop + dark DevFolio scrim */}
      <img
        src="/images/projects/rentflow-architecture.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#060606]/75 via-[#060606]/80 to-[#060606]/90"
      />

      <div className="container relative z-10 flex flex-col items-center justify-center space-y-6">
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[64px]">
          I am {profile.name}
        </h1>

        <p
          aria-live="polite"
          className="min-h-[2.75rem] font-sans text-xl font-semibold text-white/95 sm:text-3xl lg:text-[34px]"
        >
          <span>{displayedRole}</span>
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-1 bg-[#0078ff] motion-safe:animate-pulse"
          />
        </p>

        <p className="max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
          {profile.subheadline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <Link
            href="#portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-[#0078ff] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0078ff]/85"
          >
            <span>Explore Portfolio</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/15"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Download CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

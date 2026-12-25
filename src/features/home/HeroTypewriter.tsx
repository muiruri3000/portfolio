"use client";

import * as React from "react";

const roles = [
  "Backend & Django Engineer",
  "AWS Certified Solutions Architect",
  "Kubernetes & DevOps Engineer",
  "Governed AI (MCP) Systems Builder",
];

export function HeroTypewriter() {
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
  );
}

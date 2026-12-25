import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroTypewriter } from "./HeroTypewriter";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-78px)] items-center justify-center overflow-hidden bg-[#060606] py-20 text-center text-white"
    >
      {/* Zero-network-cost architectural grid backdrop + dark DevFolio scrim for instant LCP */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(0,120,255,0.18),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#060606]/40 via-[#060606]/70 to-[#060606]/95"
      />

      <div className="container relative z-10 flex flex-col items-center justify-center space-y-6">
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[64px]">
          I am {profile.name}
        </h1>

        <HeroTypewriter />

        <p className="max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
          {profile.subheadline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <Link
            href="#portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-[#0062d1] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0062d1]/85"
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

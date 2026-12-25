import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ExperienceTimeline } from "@/features/about/ExperienceTimeline";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About & Experience",
  description:
    "Career background, professional experience, AWS & Kubernetes certifications, and computer science education of Joseph Muiruri.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About & Experience | Joseph Muiruri",
    description:
      "Career background, professional experience, AWS & Kubernetes certifications, and computer science education of Joseph Muiruri.",
    url: "/about/",
  },
};

export default function AboutPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container space-y-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            as="h1"
            eyebrow="About"
            title={profile.fullName}
            description={`${profile.headline} · ${profile.location}`}
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild>
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact me</span>
              </Link>
            </Button>
          </div>
        </div>

        <ExperienceTimeline />
      </div>
    </section>
  );
}

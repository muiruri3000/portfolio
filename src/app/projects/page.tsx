import type { Metadata } from "next";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectFilterGrid } from "@/features/projects/ProjectFilterGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Production systems (RentFlow, CleaHub, Ruiru Titans) and AWS infrastructure proofs by Joseph Muiruri, complete with architecture diagrams and verified outcomes.",
  alternates: { canonical: "/projects/" },
  openGraph: {
    title: "Work & Production Case Studies | Joseph Muiruri",
    description:
      "Production systems (RentFlow, CleaHub, Ruiru Titans) and AWS infrastructure proofs by Joseph Muiruri, complete with architecture diagrams and verified outcomes.",
    url: "/projects/",
  },
};

export default function ProjectsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container space-y-10">
        <SectionHeader
          as="h1"
          eyebrow="Case Studies & Evidence"
          title="Work & Production Systems"
          description="Production platforms are separated clearly from controlled infrastructure proofs. Select any project to inspect its architecture, security controls, my exact contribution, and verified outcomes."
        />

        <ProjectFilterGrid items={projects} />
      </div>
    </section>
  );
}

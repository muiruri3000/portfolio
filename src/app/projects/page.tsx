import type { Metadata } from "next";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectCard } from "@/features/projects/ProjectCard";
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
  const counts = {
    all: projects.length,
    Production: projects.filter((p) => p.status === "Production").length,
    "Infrastructure proof": projects.filter(
      (p) => p.status === "Infrastructure proof"
    ).length,
  };

  return (
    <section className="py-14 sm:py-20">
      <div className="container space-y-10">
        <SectionHeader
          as="h1"
          eyebrow="Case Studies & Evidence"
          title="Work & Production Systems"
          description="Production platforms are separated clearly from controlled infrastructure proofs. Select any project to inspect its architecture, security controls, my exact contribution, and verified outcomes."
        />

        <ProjectFilterGrid counts={counts}>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </ProjectFilterGrid>
      </div>
    </section>
  );
}

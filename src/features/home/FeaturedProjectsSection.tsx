import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectCard } from "@/features/projects/ProjectCard";
import { projects } from "@/data/projects";

export function FeaturedProjectsSection() {
  const featured = projects.filter((item) => item.featured);

  return (
    <section
      aria-labelledby="featured-work-heading"
      className="border-b border-border py-16 sm:py-20"
    >
      <div className="container space-y-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Selected Evidence"
            title="Production systems & infrastructure proofs"
            description="Every project below clearly separates live production platforms from controlled infrastructure proofs, documenting architecture decisions, security controls, and real outcomes."
          />
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/projects">
              <span>View all work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

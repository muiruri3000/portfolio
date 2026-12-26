import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/common/SmartImage";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { ProjectCaseStudy } from "@/types/portfolio";

export function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const isBadgeCover = project.coverImage.src.includes("/badges/");

  return (
    <Card
      data-project-status={project.status}
      className="group flex h-full flex-col overflow-hidden transition-all duration-200 hover:border-primary/40 hover:shadow-md"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted/40"
        aria-label={`Read ${project.name} case study`}
      >
        <SmartImage
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          loading="lazy"
          className={
            isBadgeCover
              ? "mx-auto h-full w-auto object-contain p-8 transition-transform duration-300 group-hover:scale-[1.03]"
              : "h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          }
        />
      </Link>

      <CardHeader className="space-y-3 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <StatusBadge status={project.status} />
          <span className="font-mono text-xs text-muted-foreground">
            {project.timeframe}
          </span>
        </div>

        <div>
          <Link
            href={`/projects/${project.slug}`}
            className="font-display text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary"
          >
            {project.name}
          </Link>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            {project.shortTitle}
          </p>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        {project.outcomes.length > 0 && (
          <div className="rounded-lg border border-border/80 bg-muted/40 px-3.5 py-2.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {project.outcomes[0].label}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-foreground">
              {project.outcomes[0].value}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((tech) => (
            <Badge key={tech} variant="outline" className="font-mono text-[11px]">
              {tech}
            </Badge>
          ))}
          {project.stack.length > 5 && (
            <Badge variant="outline" className="font-mono text-[11px]">
              +{project.stack.length - 5}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-3 border-t border-border/70 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <span>Read case study</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            <span>{project.liveLabel ?? "Live"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </CardFooter>
    </Card>
  );
}

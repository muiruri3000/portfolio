import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { SmartImage } from "@/components/common/SmartImage";
import { CleaHubArchitectureSvg } from "@/components/common/CleaHubArchitectureSvg";
import { ProjectCard } from "@/features/projects/ProjectCard";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  related: ProjectCaseStudy[];
}

export function CaseStudyView({ project, related }: CaseStudyViewProps) {
  return (
    <article className="py-12 sm:py-16">
      <div className="container space-y-12">
        {/* Top breadcrumb & header */}
        <div className="space-y-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all work</span>
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge status={project.status} />
              <Badge variant="secondary">{project.category}</Badge>
              <span className="font-mono text-xs text-muted-foreground">
                {project.timeframe}
              </span>
            </div>

            <h1 className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {project.name} — {project.shortTitle}
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {project.summaryPlain}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <Button asChild>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Visit {project.liveLabel ?? "Live Site"}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              )}
              {project.repoUrl && (
                <Button asChild variant="outline">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              )}
              <Button asChild variant="secondary">
                <Link href="/contact">Discuss a similar system</Link>
              </Button>
            </div>
          </div>

          {/* Snapshot metadata bar */}
          <dl className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Status
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {project.status}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Intended Users
              </dt>
              <dd className="mt-1 text-sm text-foreground">{project.audience}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Core Architecture
              </dt>
              <dd className="mt-1 text-sm text-foreground">
                {project.stack.slice(0, 4).join(" · ")}
              </dd>
            </div>
          </dl>
        </div>

        {/* Verified Outcomes */}
        <section aria-labelledby="outcomes-heading" className="space-y-4">
          <h2
            id="outcomes-heading"
            className="font-display text-2xl font-semibold text-foreground"
          >
            Verified Outcomes & Evidence
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {project.outcomes.map((outcome) => (
              <Card key={outcome.label}>
                <CardHeader className="pb-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {outcome.label}
                  </p>
                  <CardTitle className="text-2xl text-primary">
                    {outcome.value}
                  </CardTitle>
                </CardHeader>
                {outcome.note && (
                  <CardContent>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {outcome.note}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong>Context & caveat:</strong> {project.outcomeCaveat}
          </p>
        </section>

        {/* Architecture Diagrams */}
        {(project.architectureDiagrams.length > 0 ||
          project.useCustomArchitectureDiagram) && (
          <section aria-labelledby="architecture-visuals" className="space-y-5">
            <div className="space-y-1">
              <h2
                id="architecture-visuals"
                className="font-display text-2xl font-semibold text-foreground"
              >
                System Architecture
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {project.architectureSummary}
              </p>
            </div>

            {project.useCustomArchitectureDiagram === "cleahub" && (
              <CleaHubArchitectureSvg />
            )}

            <div className="grid gap-6">
              {project.architectureDiagrams.map((diagram, idx) => (
                <figure
                  key={diagram.src}
                  className="overflow-hidden rounded-xl border border-border bg-card p-3 sm:p-4"
                >
                  <SmartImage
                    src={diagram.src}
                    alt={diagram.alt}
                    priority={idx === 0}
                    className="h-auto w-full rounded-lg border border-border/60"
                  />
                  <figcaption className="mt-3 text-xs text-muted-foreground">
                    {diagram.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Problem & My Contribution */}
        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-labelledby="problem-heading" className="space-y-4">
            <h2
              id="problem-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              The Problem & Constraints
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
            <ul className="space-y-2.5">
              {project.constraints.map((constraint) => (
                <li
                  key={constraint}
                  className="flex gap-2.5 text-sm leading-relaxed text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{constraint}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="contribution-heading" className="space-y-4">
            <h2
              id="contribution-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              My Contribution
            </h2>
            <ul className="space-y-3">
              {project.myContribution.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm leading-relaxed text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Solution & Technical Decisions */}
        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-labelledby="solution-heading" className="space-y-4">
            <h2
              id="solution-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              The Solution
            </h2>
            <ul className="space-y-3">
              {project.solution.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="decisions-heading" className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2
                id="decisions-heading"
                className="font-display text-2xl font-semibold text-foreground"
              >
                Key Technical Decisions
              </h2>
            </div>
            <div className="space-y-3">
              {project.technicalDecisions.map((item) => (
                <Card key={item.decision}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{item.decision}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.rationale}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* AI & Integrations (when applicable) */}
        {project.aiAndIntegrations && (
          <section
            aria-labelledby="ai-governance-heading"
            className="rounded-xl border border-primary/25 bg-accent/35 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2
                id="ai-governance-heading"
                className="font-display text-2xl font-semibold text-foreground"
              >
                AI Governance & External Integrations
              </h2>
            </div>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-primary">
                  Authorized Data Scope
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {project.aiAndIntegrations.dataScope}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-primary">
                  Tools & APIs
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {project.aiAndIntegrations.toolsAndApis}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-primary">
                  Access Control & Scoping
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {project.aiAndIntegrations.accessControl}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-primary">
                  Guardrails & Grounding
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {project.aiAndIntegrations.guardrails}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-xs uppercase tracking-wider text-primary">
                  Human Responsibility
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {project.aiAndIntegrations.humanInTheLoop}
                </dd>
              </div>
            </dl>
          </section>
        )}

        {/* Reliability & Security + Reflection */}
        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-labelledby="security-heading" className="space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2
                id="security-heading"
                className="font-display text-2xl font-semibold text-foreground"
              >
                Reliability & Security Controls
              </h2>
            </div>
            <ul className="space-y-2.5">
              {project.reliabilityAndSecurity.map((control) => (
                <li
                  key={control}
                  className="flex gap-2.5 text-sm leading-relaxed text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{control}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="reflection-heading" className="space-y-4">
            <h2
              id="reflection-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              Reflection & Next Steps
            </h2>
            <Card>
              <CardContent className="space-y-3 pt-6 text-sm leading-relaxed">
                <p>
                  <strong className="text-foreground">Key challenge:</strong>{" "}
                  <span className="text-muted-foreground">
                    {project.reflection.challenge}
                  </span>
                </p>
                <p>
                  <strong className="text-foreground">What I learned:</strong>{" "}
                  <span className="text-muted-foreground">
                    {project.reflection.lesson}
                  </span>
                </p>
                <p>
                  <strong className="text-foreground">Next improvement:</strong>{" "}
                  <span className="text-muted-foreground">
                    {project.reflection.nextStep}
                  </span>
                </p>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Product Screenshots */}
        {project.screenshots.length > 0 && (
          <section aria-labelledby="screenshots-heading" className="space-y-5">
            <h2
              id="screenshots-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              Application Screenshots
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-border bg-card p-3"
                >
                  <SmartImage
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-lg border border-border/60 object-cover object-top"
                  />
                  <figcaption className="mt-2.5 text-xs text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Full Stack tags */}
        <section aria-labelledby="stack-heading" className="space-y-3">
          <h2
            id="stack-heading"
            className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Verified Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-mono text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </section>

        {/* Related Projects */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="space-y-6 border-t border-border pt-10"
          >
            <h2
              id="related-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              Related Case Studies
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

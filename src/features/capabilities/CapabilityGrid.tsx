import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { capabilities, engagementProcess } from "@/data/capabilities";

export function CapabilityGrid() {
  return (
    <div className="space-y-16">
      <div className="grid gap-6 lg:grid-cols-2">
        {capabilities.map((cap) => (
          <Card key={cap.id} className="flex h-full flex-col">
            <CardHeader className="space-y-2">
              <CardTitle className="text-xl">{cap.title}</CardTitle>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {cap.summary}
              </p>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="rounded-lg border border-border/80 bg-muted/40 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    Practical Business Value
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">
                    {cap.businessValue}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Verified Project Evidence
                  </p>
                  <ul className="space-y-2">
                    {cap.evidenceProjects.map((ev) => (
                      <li
                        key={ev.slug}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>
                          <Link
                            href={`/projects/${ev.slug}`}
                            className="font-semibold text-primary hover:underline"
                          >
                            {ev.name}
                          </Link>
                          {" — "}
                          <span className="text-muted-foreground">
                            {ev.proof}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                {cap.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" className="font-mono text-[11px]">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Engagement process for clients & partners */}
      <section aria-labelledby="process-heading" className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Delivery Approach
          </p>
          <h2
            id="process-heading"
            className="font-display text-2xl font-semibold text-foreground sm:text-3xl"
          >
            How engagements move from discovery to production
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Whether joining an engineering team or building a business system for a client, work is structured in clear, verifiable milestones.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engagementProcess.map((stage) => (
            <Card key={stage.step}>
              <CardHeader className="pb-2">
                <span className="font-mono text-xs font-semibold text-primary">
                  STEP {stage.step}
                </span>
                <CardTitle className="text-base">{stage.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {stage.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <span>Request a technical consultation or architecture review</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, Briefcase, Building2, Handshake } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeader } from "@/components/common/SectionHeader";
import { audiencePathways } from "@/data/profile";

const pathwayIcons = {
  hire: Briefcase,
  partner: Handshake,
  build: Building2,
};

export function AudiencePathwaysSection() {
  return (
    <section
      aria-labelledby="pathways-heading"
      className="border-b border-border py-16 sm:py-20"
    >
      <div className="container space-y-10">
        <SectionHeader
          eyebrow="How We Can Work Together"
          title="Built for teams hiring, partners integrating, and businesses automating"
          description="Choose the path that matches what you are evaluating — every claim links directly to deployed systems, architecture diagrams, and verified credentials."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {audiencePathways.map((pathway) => {
            const Icon = pathwayIcons[pathway.id];
            return (
              <Card key={pathway.id} className="flex h-full flex-col">
                <CardHeader className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="font-mono text-xs uppercase tracking-wider text-primary">
                      {pathway.eyebrow}
                    </p>
                  </div>
                  <CardTitle className="text-xl">{pathway.title}</CardTitle>
                </CardHeader>

                <CardContent className="flex-1 space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pathway.description}
                  </p>
                  <ul className="space-y-2 text-sm text-foreground">
                    {pathway.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="border-t border-border/70 pt-4">
                  <Link
                    href={pathway.ctaHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <span>{pathway.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

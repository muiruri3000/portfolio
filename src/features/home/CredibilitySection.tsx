import Link from "next/link";
import { ArrowRight, Award, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SmartImage } from "@/components/common/SmartImage";
import { certifications, education } from "@/data/profile";

export function CredibilitySection() {
  return (
    <section
      aria-labelledby="credentials-heading"
      className="border-b border-border py-16 sm:py-20"
    >
      <div className="container space-y-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Credentials & Background"
            title="Verified certifications & computer science foundation"
            description="Combining a BSc in Computer Science, hands-on operations management, and industry certifications across AWS, Kubernetes, Agentic AI, and networking."
          />
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <span>Full experience & bio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <Card key={cert.name} className="flex items-start gap-4 p-5">
              {cert.badgeSrc ? (
                <SmartImage
                  src={cert.badgeSrc}
                  alt={`${cert.name} badge`}
                  sizes="56px"
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-md object-contain"
                />
              ) : (
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <Award className="h-6 w-6" aria-hidden="true" />
                </span>
              )}
              <div className="space-y-1">
                <p className="font-mono text-[11px] text-muted-foreground">
                  {cert.issuer} · {cert.year}
                </p>
                <h3 className="text-sm font-semibold leading-snug text-foreground">
                  {cert.name}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {cert.focus}
                </p>
              </div>
            </Card>
          ))}

          <Card className="flex flex-col justify-between">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Education
                </span>
              </div>
              <CardTitle className="text-base">Academic Foundation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {education.map((item) => (
                <div key={item.degree}>
                  <p className="font-medium text-foreground">{item.degree}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.institution} · {item.period}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

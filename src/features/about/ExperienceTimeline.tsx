import { Award, Briefcase, CheckCircle2, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/common/SmartImage";
import { certifications, education, experience, profile } from "@/data/profile";

export function ExperienceTimeline() {
  return (
    <div className="space-y-14">
      {/* Bio + Target Roles */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Background & Engineering Focus
          </h2>
          {profile.bioParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <Card className="h-fit lg:col-span-5">
          <CardHeader>
            <CardTitle className="text-base">Target Roles & Collaboration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {profile.targetRoles.map((role) => (
                <Badge key={role} variant="secondary">
                  {role}
                </Badge>
              ))}
            </div>
            <div className="space-y-1.5 border-t border-border pt-4 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">Location:</strong>{" "}
                {profile.location}
              </p>
              <p>
                <strong className="text-foreground">Availability:</strong>{" "}
                {profile.availability}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Working Principles */}
      <section aria-labelledby="principles-heading" className="space-y-5">
        <h2
          id="principles-heading"
          className="font-display text-2xl font-semibold text-foreground"
        >
          How I Work
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {profile.workingPrinciples.map((item) => (
            <Card key={item.title}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section aria-labelledby="experience-heading" className="space-y-5">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2
            id="experience-heading"
            className="font-display text-2xl font-semibold text-foreground"
          >
            Professional Experience
          </h2>
        </div>

        <div className="space-y-4">
          {experience.map((job) => (
            <Card key={`${job.organization}-${job.period}`}>
              <CardHeader className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-lg">{job.role}</CardTitle>
                  <p className="text-sm font-medium text-primary">
                    {job.organization}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {job.period}
                </span>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {job.summary}
                </p>
                <ul className="space-y-2">
                  {job.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 text-sm leading-relaxed text-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Certifications & Education */}
      <div className="grid gap-8 lg:grid-cols-12">
        <section
          aria-labelledby="certs-heading"
          className="space-y-4 lg:col-span-7"
        >
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2
              id="certs-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              Certifications
            </h2>
          </div>
          <div className="space-y-3">
            {certifications.map((cert) => (
              <Card key={cert.name} className="flex items-start gap-4 p-4">
                {cert.badgeSrc ? (
                  <SmartImage
                    src={cert.badgeSrc}
                    alt={`${cert.name} badge`}
                    sizes="48px"
                    loading="lazy"
                    className="h-12 w-12 shrink-0 object-contain"
                  />
                ) : (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
                <div className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-foreground">
                    {cert.name}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {cert.issuer} · {cert.year}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {cert.focus}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="education-heading"
          className="space-y-4 lg:col-span-5"
        >
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2
              id="education-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              Education
            </h2>
          </div>
          <div className="space-y-3">
            {education.map((item) => (
              <Card key={item.degree} className="p-5">
                <h3 className="text-sm font-semibold text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm text-primary">{item.institution}</p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {item.period}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

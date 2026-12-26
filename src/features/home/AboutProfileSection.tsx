import Link from "next/link";
import { ArrowRight, Award, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ProtectedEmailLink } from "@/components/common/ProtectedEmail";
import { SmartImage } from "@/components/common/SmartImage";
import { audiencePathways, certifications, profile } from "@/data/profile";
import { splitEmailParts } from "@/lib/utils";

const coreStackGroups = [
  {
    group: "Backend & Data",
    items: "Python · Django · DRF · PostgreSQL · MySQL · Double-Entry Ledgers",
  },
  {
    group: "Cloud & DevOps",
    items: "AWS (EC2, RDS, VPC, ALB, ASG) · Terraform · CloudFormation · Docker · Kubernetes (k3s) · GitHub Actions",
  },
  {
    group: "AI & Integrations",
    items: "Model Context Protocol (MCP) · LLM APIs · Deterministic Grounding · M-Pesa C2B · KCB Bank Till",
  },
  {
    group: "Frontend & Observability",
    items: "React · Next.js · TypeScript · Tailwind CSS · Prometheus · Grafana · AWS CloudWatch",
  },
];

export function AboutProfileSection() {
  const emailParts = splitEmailParts(profile.email);

  return (
    <section id="about" className="py-[60px]">
      <div className="container">
        <div className="rounded-md bg-white p-6 shadow-devfolio sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left column: Identity metadata + verified stack & badges */}
            <div className="space-y-8 lg:col-span-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-lg bg-[#0a090f] text-white shadow-sm">
                  <span className="font-display text-3xl font-bold tracking-tight">
                    JM
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[#66b2ff]">
                    AWS SAA
                  </span>
                </div>

                <div className="space-y-2 text-[15px] text-foreground">
                  <dl className="space-y-2">
                    <div>
                      <dt className="inline font-semibold text-heading">Name: </dt>
                      <dd className="inline">{profile.fullName}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-heading">Profile: </dt>
                      <dd className="inline">{profile.headline}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-heading">Email: </dt>
                      <dd className="inline">
                        <ProtectedEmailLink
                          user={emailParts.user}
                          domain={emailParts.domain}
                          className="text-primary hover:underline"
                        />
                      </dd>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <dt className="sr-only">Location</dt>
                      <dd className="flex items-center gap-1.5">
                        <MapPin
                          className="h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{profile.location}</span>
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-heading hover:text-primary"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-heading hover:text-primary"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <ProtectedEmailLink
                      user={emailParts.user}
                      domain={emailParts.domain}
                      className="inline-flex items-center gap-1 text-heading hover:text-primary"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </ProtectedEmailLink>
                  </div>
                </div>
              </div>

              {/* Evidence-backed technical stack (no arbitrary percentage bars) */}
              <div className="space-y-4">
                <h3 className="font-display text-[18px] font-bold text-heading">
                  Core Technical Stack
                </h3>
                <div className="space-y-3">
                  {coreStackGroups.map((row) => (
                    <div
                      key={row.group}
                      className="border-l-2 border-[#0078ff] pl-3.5"
                    >
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-heading">
                        {row.group}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-foreground">
                        {row.items}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Certification Badges */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {certifications
                  .filter((c) => c.badgeSrc)
                  .map((cert) => (
                    <div
                      key={cert.name}
                      className="flex items-center gap-2 rounded-md border border-border bg-secondary/40 px-2.5 py-1.5"
                    >
                      <SmartImage
                        src={cert.badgeSrc}
                        alt={`${cert.name} badge`}
                        sizes="36px"
                        loading="lazy"
                        className="h-9 w-9 object-contain"
                      />
                      <span className="max-w-[130px] text-[11px] font-medium leading-tight text-heading">
                        {cert.name}
                      </span>
                    </div>
                  ))}
                <div className="flex items-center gap-1.5 rounded-md border border-border bg-secondary/40 px-2.5 py-2 text-[11px] font-medium text-heading">
                  <Award className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Agentic AI on AWS (BeSA)</span>
                </div>
              </div>
            </div>

            {/* Right column: About me + 3 audience pathways */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <h2 className="devfolio-left-bar font-display text-[28px] font-bold text-heading">
                  About me
                </h2>
                <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-foreground">
                  {profile.bioParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
                {audiencePathways.map((pathway) => (
                  <Link
                    key={pathway.id}
                    href={pathway.ctaHref}
                    className="group rounded-lg border border-border p-3.5 transition-colors hover:border-[#0078ff] hover:bg-[#0078ff]/[0.03]"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {pathway.eyebrow.replace("For ", "")}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-heading group-hover:text-primary">
                      {pathway.ctaLabel}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

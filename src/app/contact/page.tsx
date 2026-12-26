import type { Metadata } from "next";
import { ArrowUpRight, Clock, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import {
  ProtectedEmailLink,
  ProtectedEmailText,
} from "@/components/common/ProtectedEmail";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactForm } from "@/features/contact/ContactForm";
import { profile } from "@/data/profile";
import { splitEmailParts } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Joseph Muiruri for backend, cloud, DevOps, or AI engineering roles, technical partnerships, and business system builds.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact Joseph Muiruri — Backend, Cloud & AI Engineer",
    description:
      "Contact Joseph Muiruri for backend, cloud, DevOps, or AI engineering roles, technical partnerships, and business system builds.",
    url: "/contact/",
  },
};

export default function ContactPage() {
  const emailParts = splitEmailParts(profile.email);

  return (
    <section className="py-14 sm:py-20">
      <div className="container space-y-10">
        <SectionHeader
          as="h1"
          eyebrow="Contact"
          title="Start a conversation"
          description="Whether you are hiring for a backend/cloud/DevOps team, exploring a technical partnership, or scoping a custom business platform, reach out below or connect directly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-4 lg:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Direct Channels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <ProtectedEmailLink
                  user={emailParts.user}
                  domain={emailParts.domain}
                  className="flex items-center justify-between rounded-lg border border-border p-3.5 transition-colors hover:bg-muted/60"
                >
                  <span className="flex items-center gap-2.5 font-medium text-foreground">
                    <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                    <ProtectedEmailText
                      user={emailParts.user}
                      domain={emailParts.domain}
                    />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </ProtectedEmailLink>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border p-3.5 transition-colors hover:bg-muted/60"
                >
                  <span className="flex items-center gap-2.5 font-medium text-foreground">
                    <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border p-3.5 transition-colors hover:bg-muted/60"
                >
                  <span className="flex items-center gap-2.5 font-medium text-foreground">
                    <Github className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>github.com/muiruri3000</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>

                <a
                  href={profile.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border p-3.5 transition-colors hover:bg-muted/60"
                >
                  <span className="flex items-center gap-2.5 font-medium text-foreground">
                    <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-3 pt-6 text-sm text-muted-foreground">
                <p className="flex items-center gap-2 text-foreground">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{profile.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Available for on-site, hybrid, and remote collaboration</span>
                </p>
                <p className="text-xs leading-relaxed">
                  {profile.availability}.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

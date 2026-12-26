import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import {
  ProtectedEmailLink,
  ProtectedEmailText,
} from "@/components/common/ProtectedEmail";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { splitEmailParts } from "@/lib/utils";

export function ContactCtaSection() {
  const emailParts = splitEmailParts(profile.email);

  return (
    <section aria-labelledby="cta-heading" className="py-16 sm:py-20">
      <div className="container">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Next Step
              </p>
              <h2
                id="cta-heading"
                className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Hiring for backend/cloud engineering, exploring a technical partnership, or scoping a business system?
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Share your role, architecture challenge, or operational workflow. I respond directly from{" "}
                <ProtectedEmailText
                  user={emailParts.user}
                  domain={emailParts.domain}
                  className="font-mono text-foreground"
                />
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact/">
                  <span>Get in touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <ProtectedEmailLink
                  user={emailParts.user}
                  domain={emailParts.domain}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email directly</span>
                </ProtectedEmailLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const faqItems = [
  {
    num: "01.",
    question: "What roles and engagement models are you open to?",
    answer:
      "I am open to Backend (Python/Django), Cloud Solutions Architect (AWS), DevOps/Platform (Docker/Kubernetes), and AI Systems (MCP) roles — across on-site, hybrid, and remote teams as well as technical consulting engagements.",
  },
  {
    num: "02.",
    question: "How do you govern AI assistants connected to live business data?",
    answer:
      "In RentFlow and CleaHub, AI models never receive unrestricted database access. Tool calls run through scoped Model Context Protocol (MCP) servers with tenant-level ORM isolation, short-lived HMAC actor tokens or scoped API keys, live role verification, and deterministic financial grounding against live ledger snapshots.",
  },
  {
    num: "03.",
    question: "How do you work with business owners or technical partners on new builds?",
    answer:
      "Engagements follow four transparent milestones: workflow discovery in plain language, scoped architecture and clickable/functional prototype, iterative engineering with tests and staging reviews, and reproducible production deployment with clear handover documentation.",
  },
  {
    num: "04.",
    question: "Which projects are live in production versus controlled infrastructure proofs?",
    answer:
      "RentFlow (telmacsolutions.co.ke), CleaHub (cleahub.co.ke), and Ruiru Titans (ruirutitans.com) are live production platforms. The AWS Multi-AZ VPC/ALB/ASG/RDS and CloudWatch/SNS/Prometheus suite is explicitly labelled as an Infrastructure Proof built and stress-tested for architecture validation.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number>(0);

  return (
    <section id="faq" className="py-[60px]">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 className="font-display text-[32px] font-normal leading-tight text-heading sm:text-[34px]">
              Frequently Asked{" "}
              <strong className="font-bold">Questions</strong>
            </h2>
            <p className="text-[15px] leading-relaxed text-foreground/80">
              Straight answers for hiring managers, technical partners, and
              business owners evaluating how I architect, govern, and deliver
              production systems.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-8">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.num}
                  className="rounded-md bg-white p-5 shadow-devfolio-faq"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <span
                      className={cn(
                        "font-display text-[17px] font-semibold leading-snug transition-colors sm:text-[18px]",
                        isOpen ? "text-[#0078ff]" : "text-heading hover:text-[#0078ff]"
                      )}
                    >
                      <span className="mr-2 font-bold text-[#0078ff]">
                        {item.num}
                      </span>
                      {item.question}
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        "mt-1 h-4 w-4 shrink-0 transition-transform duration-200",
                        isOpen
                          ? "rotate-90 text-[#0078ff]"
                          : "text-foreground/70"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-3 border-t border-border/60 pt-3 text-[15px] leading-relaxed text-foreground">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

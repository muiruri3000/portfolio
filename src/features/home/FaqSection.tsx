"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { faqItems } from "@/data/faqs";
import { cn } from "@/lib/utils";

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
              const buttonId = `faq-trigger-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.num}
                  className="rounded-md bg-white p-5 shadow-devfolio-faq"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <span
                      className={cn(
                        "font-display text-[17px] font-semibold leading-snug transition-colors sm:text-[18px]",
                        isOpen ? "text-primary" : "text-heading hover:text-primary"
                      )}
                    >
                      <span className="mr-2 font-bold text-primary">
                        {item.num}
                      </span>
                      {item.question}
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        "mt-1 h-4 w-4 shrink-0 transition-transform duration-200",
                        isOpen
                          ? "rotate-90 text-primary"
                          : "text-foreground/70"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="mt-3 border-t border-border/60 pt-3 text-[15px] leading-relaxed text-foreground"
                    >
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

import Link from "next/link";
import { Cloud, Cpu, CreditCard, Layers } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { capabilities } from "@/data/capabilities";

const capabilityIcons = [Layers, Cpu, CreditCard, Cloud];

export function ServicesSection() {
  return (
    <section id="services" className="py-[60px]">
      <div className="container space-y-12">
        <SectionHeader
          title="Capabilities"
          description="Practical engineering capabilities backed directly by deployed production platforms and cloud infrastructure proofs."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {capabilities.map((cap, index) => {
            const Icon = capabilityIcons[index % capabilityIcons.length];
            return (
              <div
                key={cap.id}
                className="group relative flex flex-col justify-between rounded-[18px] border-b-[5px] border-white bg-white px-8 py-12 shadow-devfolio-card transition-all duration-300 hover:-translate-y-2.5 hover:border-[#0062d1]"
              >
                <div>
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#0062d1] text-white shadow-sm">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-[22px] font-bold text-heading transition-colors group-hover:text-[#0062d1]">
                    {cap.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-relaxed text-foreground">
                    {cap.summary}
                  </p>

                  <p className="mt-3 text-[14px] leading-relaxed text-heading/80">
                    <strong className="font-semibold">Business value:</strong>{" "}
                    {cap.businessValue}
                  </p>
                </div>

                <div className="mt-6 space-y-2 border-t border-border/70 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Verified Evidence
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {cap.evidenceProjects.map((ev) => (
                      <Link
                        key={ev.slug}
                        href={`/projects/${ev.slug}`}
                        className="font-medium text-[#0062d1] hover:underline"
                      >
                        {ev.name} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

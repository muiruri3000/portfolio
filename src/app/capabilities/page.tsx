import type { Metadata } from "next";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CapabilityGrid } from "@/features/capabilities/CapabilityGrid";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Evidence-backed engineering capabilities across Python/Django multi-tenant backends, governed AI & MCP servers, payment APIs, AWS cloud architecture, and Kubernetes.",
  alternates: { canonical: "/capabilities/" },
  openGraph: {
    title: "Capabilities & Engineering Depth | Joseph Muiruri",
    description:
      "Evidence-backed engineering capabilities across Python/Django multi-tenant backends, governed AI & MCP servers, payment APIs, AWS cloud architecture, and Kubernetes.",
    url: "/capabilities/",
  },
};

export default function CapabilitiesPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container space-y-12">
        <SectionHeader
          as="h1"
          eyebrow="Capabilities & Delivery"
          title="Engineering depth backed by deployed systems"
          description="Rather than arbitrary skill bars, each capability below links directly to the production platforms and cloud infrastructure proofs where it has been engineered and operated."
        />

        <CapabilityGrid />
      </div>
    </section>
  );
}

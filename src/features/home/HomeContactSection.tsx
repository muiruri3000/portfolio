import { FileText, Mail, MapPin } from "lucide-react";
import { ProtectedEmailLink } from "@/components/common/ProtectedEmail";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactForm } from "@/features/contact/ContactForm";
import { profile } from "@/data/profile";
import { splitEmailParts } from "@/lib/utils";

export function HomeContactSection() {
  const emailParts = splitEmailParts(profile.email);

  return (
    <section id="contact" className="py-[60px]">
      <div className="container space-y-10">
        <SectionHeader
          title="Contact"
          description="Reach out for backend, cloud, DevOps, or AI engineering roles, technical partnerships, or practical business system builds."
        />

        {/* DevFolio top shadowed info-wrap card */}
        <div className="rounded-md bg-white p-7 shadow-devfolio-contact">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="group flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#0062d1]/40 text-[#0062d1] transition-colors duration-300 group-hover:bg-[#0062d1] group-hover:text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[18px] font-bold text-heading">
                  Location
                </h3>
                <p className="mt-1 text-sm text-foreground">
                  {profile.location}
                </p>
                <p className="text-xs text-muted-foreground">
                  On-Site, Hybrid &amp; Remote
                </p>
              </div>
            </div>

            <div className="group flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#0062d1]/40 text-[#0062d1] transition-colors duration-300 group-hover:bg-[#0062d1] group-hover:text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[18px] font-bold text-heading">
                  Email Me
                </h3>
                <ProtectedEmailLink
                  user={emailParts.user}
                  domain={emailParts.domain}
                  className="mt-1 block break-all text-sm text-foreground hover:text-[#0062d1]"
                />
              </div>
            </div>

            <div className="group flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#0062d1]/40 text-[#0062d1] transition-colors duration-300 group-hover:bg-[#0062d1] group-hover:text-white">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[18px] font-bold text-heading">
                  Resume &amp; Profiles
                </h3>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                  <a
                    href={profile.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0062d1] hover:underline"
                  >
                    Download CV
                  </a>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-[#0062d1]"
                  >
                    GitHub
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-[#0062d1]"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DevFolio bottom shadowed contact form card */}
        <ContactForm />
      </div>
    </section>
  );
}

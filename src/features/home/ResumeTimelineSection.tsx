import { ProtectedEmailText } from "@/components/common/ProtectedEmail";
import { SectionHeader } from "@/components/common/SectionHeader";
import { certifications, education, experience, profile } from "@/data/profile";
import { splitEmailParts } from "@/lib/utils";

export function ResumeTimelineSection() {
  const emailParts = splitEmailParts(profile.email);

  return (
    <section id="resume" className="py-[60px]">
      <div className="container space-y-12">
        <SectionHeader
          title="Resume"
          description="Verified professional experience, computer science education, and industry certifications across cloud architecture, backend engineering, and Kubernetes."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left column: Summary, Education, Certifications */}
          <div className="space-y-8">
            <div>
              <h3 className="mb-5 font-display text-[26px] font-bold text-heading">
                Summary
              </h3>
              <div className="devfolio-timeline-item">
                <h4 className="font-display text-[18px] font-semibold uppercase text-heading/85">
                  {profile.fullName}
                </h4>
                <p className="mt-2 text-sm italic leading-relaxed text-foreground">
                  {profile.subheadline}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground">
                  <li>{profile.location}</li>
                  <li>
                    <ProtectedEmailText
                      user={emailParts.user}
                      domain={emailParts.domain}
                    />
                  </li>
                  <li>{profile.availability}</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="mb-5 font-display text-[26px] font-bold text-heading">
                Education
              </h3>
              {education.map((item) => (
                <div key={item.degree} className="devfolio-timeline-item">
                  <h4 className="font-display text-[17px] font-semibold uppercase text-heading/85">
                    {item.degree}
                  </h4>
                  <p className="mt-1 font-display text-sm font-semibold text-primary">
                    {item.period}
                  </p>
                  <p className="mt-1 text-sm italic text-foreground">
                    {item.institution}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="mb-5 font-display text-[26px] font-bold text-heading">
                Certifications
              </h3>
              {certifications.map((cert) => (
                <div key={cert.name} className="devfolio-timeline-item">
                  <h4 className="font-display text-[16px] font-semibold uppercase text-heading/85">
                    {cert.name}
                  </h4>
                  <p className="mt-1 font-display text-sm font-semibold text-primary">
                    {cert.issuer} · {cert.year}
                  </p>
                  <p className="mt-1 text-sm text-foreground">{cert.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Professional Experience */}
          <div>
            <h3 className="mb-5 font-display text-[26px] font-bold text-heading">
              Professional Experience
            </h3>
            {experience.map((job) => (
              <div
                key={`${job.organization}-${job.period}`}
                className="devfolio-timeline-item"
              >
                <h4 className="font-display text-[18px] font-semibold uppercase text-heading/85">
                  {job.role}
                </h4>
                <p className="mt-1 font-display text-sm font-semibold text-primary">
                  {job.period}
                </p>
                <p className="mt-1 text-sm italic text-foreground">
                  {job.organization}
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground">
                  {job.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { ProtectedEmailLink } from "@/components/common/ProtectedEmail";
import { profile } from "@/data/profile";
import { splitEmailParts } from "@/lib/utils";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const emailParts = splitEmailParts(profile.email);

  const socialLinks = [
    {
      href: profile.githubUrl,
      label: "GitHub profile",
      icon: Github,
      external: true,
    },
    {
      href: profile.linkedinUrl,
      label: "LinkedIn profile",
      icon: Linkedin,
      external: true,
    },
    {
      href: profile.cvPath,
      label: "Download CV (PDF)",
      icon: FileText,
      external: true,
    },
  ];

  return (
    <footer id="footer" className="bg-primary py-10 text-center text-white">
      <div className="container space-y-5">
        <p className="text-sm text-white">
          © {year}{" "}
          <strong className="font-semibold">{profile.fullName}</strong> ·{" "}
          {profile.headline} · {profile.location}
        </p>

        <div className="flex items-center justify-center gap-3">
          <ProtectedEmailLink
            user={emailParts.user}
            domain={emailParts.domain}
            aria-label="Email Joseph Muiruri"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </ProtectedEmailLink>
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-primary"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-white/95"
        >
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/projects/" className="hover:text-white">
            Portfolio
          </Link>
          <Link href="/articles/" className="hover:text-white">
            Articles
          </Link>
          <Link href="/capabilities/" className="hover:text-white">
            Capabilities
          </Link>
          <Link href="/about/" className="hover:text-white">
            About
          </Link>
          <Link href="/contact/" className="hover:text-white">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}

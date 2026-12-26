import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/features/projects/CaseStudyView";
import { getProjectBySlug, getRelatedProjects, projects } from "@/data/projects";
import { getRequestNonce } from "@/lib/nonce";
import {
  buildProjectCaseStudyJsonLd,
  safeJsonLdStringify,
} from "@/lib/seo-schema";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const canonicalPath = `/projects/${project.slug}/`;

  return {
    title: `${project.name} — ${project.shortTitle}`,
    description: project.tagline,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${project.name} — ${project.shortTitle}`,
      description: project.tagline,
      url: canonicalPath,
      images: [{ url: project.coverImage.src, alt: project.coverImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — ${project.shortTitle}`,
      description: project.tagline,
      images: [project.coverImage.src],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.relatedSlugs);
  const projectJsonLd = buildProjectCaseStudyJsonLd(project);
  const nonce = await getRequestNonce();

  return (
    <>
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdStringify(projectJsonLd),
        }}
      />
      <CaseStudyView project={project} related={related} />
    </>
  );
}

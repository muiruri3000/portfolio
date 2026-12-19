import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/features/projects/CaseStudyView";
import { getProjectBySlug, getRelatedProjects, projects } from "@/data/projects";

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

  return {
    title: `${project.name} — ${project.shortTitle}`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${project.shortTitle}`,
      description: project.tagline,
      images: [{ url: project.coverImage.src, alt: project.coverImage.alt }],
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
  return <CaseStudyView project={project} related={related} />;
}

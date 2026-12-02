import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, SITE_CONFIG } from "@/data/content";
import { CaseStudyView } from "@/components/sections/CaseStudyView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} — ${SITE_CONFIG.name}`,
    description: project.outcomeHeadline,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}

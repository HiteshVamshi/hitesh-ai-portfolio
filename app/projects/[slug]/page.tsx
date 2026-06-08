import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectLayout } from "@/components/content/ProjectLayout";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/projects";
import { getAllDocuments, getDocument } from "@/lib/content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllDocuments("projects").map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const doc = getDocument("projects", slug);
    return {
      title: doc.title,
      description: doc.summary
    };
  } catch {
    return {};
  }
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let doc;
  try {
    doc = getDocument("projects", slug);
  } catch {
    notFound();
  }

  const matchingProject = projects.find((project) => project.slug === doc.slug);
  const details = matchingProject ?? {
    title: doc.title,
    slug: doc.slug,
    problem: doc.summary,
    features: ["Architecture", "Modeling", "Evaluation"],
    stack: ["Python", "FastAPI", "Next.js"],
    live: "#",
    github: "#"
  };

  return (
    <main>
      <Section>
        <ProjectLayout details={details} summary={doc.summary} content={doc.content} />
      </Section>
    </main>
  );
}

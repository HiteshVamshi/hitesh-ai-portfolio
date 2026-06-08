import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/content/CaseStudyLayout";
import { Section } from "@/components/ui/Section";
import { caseStudies } from "@/data/case-studies";
import { getAllDocuments, getDocument } from "@/lib/content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllDocuments("case-studies").map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const doc = getDocument("case-studies", slug);
    return {
      title: doc.title,
      description: doc.summary
    };
  } catch {
    return {};
  }
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let doc;
  try {
    doc = getDocument("case-studies", slug);
  } catch {
    notFound();
  }

  const matchingStudy = caseStudies.find((study) => study.slug === doc.slug);
  const details = matchingStudy ?? {
    title: doc.title,
    slug: doc.slug,
    summary: doc.summary,
    problem: doc.summary,
    role: "AI system design, modeling, evaluation, and production implementation.",
    techniques: (doc.metadata.techniques ?? "AI, ML, EdTech").split(", "),
    stack: (doc.metadata.stack ?? "Python, FastAPI").split(", ")
  };

  return (
    <main>
      <Section>
        <CaseStudyLayout details={details} content={doc.content} />
      </Section>
    </main>
  );
}

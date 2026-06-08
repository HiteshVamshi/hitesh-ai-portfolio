import { Metadata } from "next";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { caseStudies } from "@/data/case-studies";
import { getAllDocuments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Long-form AI/ML case studies covering EdTech search, concept mastery, adaptive learning, RAG/LLM systems, and automatic test generation."
};

export default function CaseStudiesPage() {
  const docs = getAllDocuments("case-studies");

  return (
    <main>
      <Section>
        <SectionHeader
          eyebrow="Case Studies"
          title="AI systems for learning platforms."
          description="Selected work across search, mastery modeling, personalization, RAG, and assessment systems."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} {...study} />
          ))}
          {docs
            .filter((doc) => !caseStudies.some((study) => study.slug === doc.slug))
            .map((doc) => (
              <CaseStudyCard
                key={doc.slug}
                title={doc.title}
                slug={doc.slug}
                problem={doc.summary}
                role="AI/ML system design, modeling, evaluation, and production implementation."
                techniques={(doc.metadata.techniques ?? "ML, AI, EdTech").split(", ")}
                stack={(doc.metadata.stack ?? "Python, FastAPI").split(", ")}
              />
            ))}
        </div>
      </Section>
    </main>
  );
}

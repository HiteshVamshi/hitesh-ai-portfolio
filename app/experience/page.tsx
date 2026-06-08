import { Metadata } from "next";
import { Timeline } from "@/components/experience/Timeline";
import { Section, SectionHeader } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Experience timeline for Hitesh Vamshi at Embibe across search, learning algorithms, personalization, adaptive learning, LLM/RAG, and AI content workflows."
};

export default function ExperiencePage() {
  return (
    <main>
      <Section>
        <SectionHeader
          eyebrow="Experience"
          title="Embibe AI systems from search relevance to personalized learning."
          description="Hitesh worked on production EdTech AI systems across search, NLP, ranking, concept mastery, knowledge tracing, adaptive practice, personalized learning paths, automatic test generation, score prediction, rank prediction, and LLM/RAG-based content workflows."
        />
        <Timeline />
      </Section>
    </main>
  );
}

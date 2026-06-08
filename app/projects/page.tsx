import { Metadata } from "next";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Open EdTech AI Lab projects: semantic search, knowledge tracing, adaptive practice, RAG doubt solving, test generation, and analytics dashboards."
};

export default function ProjectsPage() {
  return (
    <main>
      <Section>
        <SectionHeader
          eyebrow="Projects"
          title="Applied EdTech AI builds."
          description="Search, mastery, adaptive practice, RAG, test generation, and analytics systems."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </Section>
    </main>
  );
}

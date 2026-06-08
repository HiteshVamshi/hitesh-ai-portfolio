import { Metadata } from "next";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Hero } from "@/components/home/Hero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { caseStudies } from "@/data/case-studies";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Senior Data Scientist & AI Engineer",
  description:
    "Focused portfolio for Hitesh Vamshi: EdTech AI, search, ranking, personalization, knowledge tracing, RAG, LLMs, and learning analytics."
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Section>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <p className="text-sm text-muted">Best fit</p>
            <h2 className="mt-3 text-xl font-semibold text-foreground">
              Senior AI / ML roles
            </h2>
          </Card>
          <Card>
            <p className="text-sm text-muted">Domain</p>
            <h2 className="mt-3 text-xl font-semibold text-foreground">
              EdTech personalization
            </h2>
          </Card>
          <Card>
            <p className="text-sm text-muted">Strength</p>
            <h2 className="mt-3 text-xl font-semibold text-foreground">
              Production search and RAG
            </h2>
          </Card>
        </div>
      </Section>
      <Section className="border-y border-border bg-white/[0.015]">
        <SectionHeader
          eyebrow="Selected Work"
          title="Selected AI systems."
          description="Production-oriented work across search relevance, student modeling, and grounded LLM systems for learning platforms."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {caseStudies.slice(0, 3).map((study) => (
            <CaseStudyCard key={study.slug} {...study} />
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeader
          eyebrow="Projects"
          title="Applied AI builds."
          description="Focused projects that show system design, model choices, evaluation, and product judgment."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
        <div className="mt-8">
          <Button href="/projects" variant="secondary">
            View all projects
          </Button>
        </div>
      </Section>
      <Section className="border-y border-border bg-white/[0.015]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accentBlue">
              Experience
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Embibe, Jan 2020 - Apr 2025
            </h2>
          </div>
          <div>
            <p className="leading-8 text-muted">{experience[0].summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/experience" variant="secondary">
                View experience
              </Button>
              <Button href="/skills" variant="ghost">
                View skills
              </Button>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accentGreen">
              Resume
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Available for senior AI and ML engineering roles.
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted">
              Focused on EdTech AI, search and ranking, personalization, RAG, LLM systems, and applied ML products.
            </p>
          </div>
          <Button href="/resume">View Resume</Button>
        </div>
      </Section>
    </main>
  );
}

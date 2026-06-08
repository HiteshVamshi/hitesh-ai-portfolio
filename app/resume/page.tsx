import { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { caseStudies } from "@/data/case-studies";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume page for Hitesh Vamshi with summary, skills, experience, selected case studies, selected projects, education, and PDF embed."
};

export default function ResumePage() {
  return (
    <main>
      <Section>
        <SectionHeader
          eyebrow="Resume"
          title="Senior Data Scientist / AI Engineer for EdTech AI systems."
          description="Production experience across search, ranking, knowledge tracing, adaptive learning, RAG, LLM workflows, learning analytics, and backend AI product implementation."
        />
        <div className="mb-8">
          <Button href="/resume.pdf">Download Resume</Button>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card>
            <h2 className="text-xl font-semibold text-foreground">Core skills</h2>
            <p className="mt-3 leading-7 text-muted">
              {skillGroups
                .flatMap((group) => group.skills)
                .slice(0, 32)
                .join(", ")}
            </p>
          </Card>
          <Card>
            <h2 className="text-xl font-semibold text-foreground">Experience</h2>
            <p className="mt-3 leading-7 text-muted">{experience[0].summary}</p>
          </Card>
          <Card>
            <h2 className="text-xl font-semibold text-foreground">Education</h2>
            <p className="mt-3 leading-7 text-muted">
              IIT Guwahati, Computer Science and Engineering.
            </p>
          </Card>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Card>
            <h2 className="text-xl font-semibold text-foreground">Selected case studies</h2>
            <ul className="mt-4 space-y-3 text-muted">
              {caseStudies.map((study) => (
                <li key={study.slug}>{study.title}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-xl font-semibold text-foreground">Selected projects</h2>
            <ul className="mt-4 space-y-3 text-muted">
              {projects.slice(0, 4).map((project) => (
                <li key={project.slug}>{project.title}</li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>
    </main>
  );
}

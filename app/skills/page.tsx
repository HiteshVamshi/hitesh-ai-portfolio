import { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Hitesh Vamshi skills across AI/ML, search/ranking, LLM/RAG, data engineering, EdTech, backend engineering, databases, infra, and dashboards."
};

export default function SkillsPage() {
  return (
    <main>
      <Section>
        <SectionHeader
          eyebrow="Skills"
          title="A hiring-manager view of the AI systems toolkit."
          description="Grouped by the areas most relevant to senior data scientist, AI engineer, ML engineer, applied scientist, search/ranking ML, LLM/RAG, and EdTech AI roles."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <Card key={group.name}>
              <h2 className="text-xl font-semibold text-foreground">{group.name}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-white/[0.03] px-3 py-2 text-sm text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Database,
  FileText,
  Gauge,
  GitBranch,
  Layers3,
  Lightbulb,
  Network,
  Route,
  Search,
  ServerCog,
  Sparkles,
  Target,
  UserRoundCheck
} from "lucide-react";
import { Card } from "@/components/ui/Card";

type CaseStudyDetails = {
  title: string;
  slug: string;
  summary: string;
  problem: string;
  role: string;
  techniques: string[];
  stack: string[];
};

type ParsedSection = {
  heading: string;
  body: string[];
};

const headingLabels: Record<string, string> = {
  "One-line summary": "Snapshot",
  "Business/Product Context": "Product Context",
  "ML/AI Approach": "AI Approach",
  "Engineering Implementation": "Implementation",
  "What I Would Improve Today": "Future Direction"
};

const headingIcons = {
  Snapshot: Sparkles,
  Problem: Target,
  "Product Context": Layers3,
  "My Role": UserRoundCheck,
  "System Architecture": GitBranch,
  "Data Used": Database,
  "AI Approach": BrainCircuit,
  Implementation: ServerCog,
  Challenges: Gauge,
  Impact: BarChart3,
  "Future Direction": Lightbulb,
  "Related Skills": Network
};

const flowBySlug: Record<string, string[]> = {
  "search-discovery": ["Query", "Understanding", "Retrieval", "Ranking", "Results"],
  "concept-mastery": ["Attempts", "Signals", "Mastery Model", "Diagnosis", "Next Action"],
  "adaptive-learning": ["Student State", "Candidates", "Policy", "Sequencing", "Learning Path"],
  "rag-llm-education": ["Question", "Retriever", "Context", "LLM", "Grounded Answer"],
  "automatic-test-generation": ["Blueprint", "Question Bank", "Constraints", "Balanced Test"]
};

function parseSections(source: string) {
  const lines = source.trim().split("\n");
  const sections: ParsedSection[] = [];
  let current: ParsedSection | null = null;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) {
        sections.push(current);
      }
      const rawHeading = line.replace(/^## /, "");
      current = {
        heading: headingLabels[rawHeading] ?? rawHeading,
        body: []
      };
      continue;
    }

    if (current && line.trim()) {
      current.body.push(line);
    }
  }

  if (current) {
    sections.push(current);
  }

  return sections;
}

function SectionBody({ body }: { body: string[] }) {
  const text = body.join("\n");

  if (text.startsWith("- ")) {
    return (
      <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
        {text.split("\n").map((item) => (
          <li key={item}>{item.replace(/^- /, "")}</li>
        ))}
      </ul>
    );
  }

  return (
    <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{text}</p>
  );
}

function SystemFlow({ slug }: { slug: string }) {
  const steps = flowBySlug[slug] ?? ["Problem", "Data", "Model", "Service", "Impact"];

  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-accentBlue/30 bg-accentBlue/10">
          <Route className="h-4 w-4 text-accentBlue" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">System Flow</p>
          <p className="text-xs text-muted">High-level architecture</p>
        </div>
      </div>
      <div className="grid gap-3">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-xs font-semibold text-accentGreen">
              {index + 1}
            </div>
            <div className="min-h-10 flex-1 rounded-md border border-border/80 bg-white/[0.025] px-3 py-2 text-sm text-foreground">
              {step}
            </div>
            {index < steps.length - 1 ? (
              <ArrowRight className="hidden h-4 w-4 text-muted sm:block" />
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}

export function CaseStudyLayout({
  details,
  content
}: {
  details: CaseStudyDetails;
  content: string;
}) {
  const sections = parseSections(content);
  const snapshot = sections.find((section) => section.heading === "Snapshot");
  const articleSections = sections.filter((section) => section.heading !== "Snapshot");

  return (
    <div className="space-y-10">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accentBlue">
            Case Study
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
            {details.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            {details.summary}
          </p>
          {snapshot ? (
            <div className="mt-7 rounded-lg border border-accentBlue/25 bg-accentBlue/10 p-5">
              <p className="text-sm leading-7 text-foreground">
                {snapshot.body.join(" ")}
              </p>
            </div>
          ) : null}
        </div>
        <SystemFlow slug={details.slug} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <Target className="mb-4 h-5 w-5 text-accentBlue" />
          <p className="text-sm font-semibold text-foreground">Problem</p>
          <p className="mt-3 text-sm leading-6 text-muted">{details.problem}</p>
        </Card>
        <Card>
          <UserRoundCheck className="mb-4 h-5 w-5 text-accentPurple" />
          <p className="text-sm font-semibold text-foreground">Role</p>
          <p className="mt-3 text-sm leading-6 text-muted">{details.role}</p>
        </Card>
        <Card>
          <Search className="mb-4 h-5 w-5 text-accentGreen" />
          <p className="text-sm font-semibold text-foreground">Core Stack</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {details.stack.slice(0, 5).join(" / ")}
          </p>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        {details.techniques.map((item) => (
          <span
            key={item}
            className="rounded-md border border-border bg-white/[0.025] px-3 py-2 text-sm text-muted"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {articleSections.map((section) => {
          const Icon =
            headingIcons[section.heading as keyof typeof headingIcons] ?? FileText;
          const isArchitecture = section.heading === "System Architecture";

          return (
            <Card
              key={section.heading}
              className={isArchitecture ? "lg:col-span-2" : undefined}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background">
                  <Icon className="h-4 w-4 text-accentBlue" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">
                  {section.heading}
                </h2>
              </div>
              <SectionBody body={section.body} />
            </Card>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3 border-t border-border pt-8">
        <Link
          href="/case-studies"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white/[0.03] px-4 py-2 text-sm font-semibold text-foreground transition hover:border-accentBlue/60"
        >
          Back to Case Studies
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-accentBlue px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
        >
          Contact Hitesh
        </Link>
      </div>
    </div>
  );
}

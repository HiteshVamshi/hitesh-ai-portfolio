import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  Gauge,
  Github,
  LayoutDashboard,
  ListChecks,
  Rocket,
  ServerCog,
  Sparkles,
  Target
} from "lucide-react";
import { Card } from "@/components/ui/Card";

type ProjectDetails = {
  title: string;
  slug: string;
  problem: string;
  features: string[];
  stack: string[];
  live: string;
  github: string;
};

type ParsedSection = {
  heading: string;
  body: string[];
};

const headingLabels: Record<string, string> = {
  "Why this project matters": "Why It Matters",
  "ML/AI methods": "AI Methods",
  "Backend design": "Backend",
  "Frontend/demo design": "Demo Experience"
};

const headingIcons = {
  Problem: Target,
  "Why It Matters": Sparkles,
  Dataset: Database,
  Features: ListChecks,
  Architecture: Boxes,
  "AI Methods": BrainCircuit,
  Backend: ServerCog,
  "Demo Experience": LayoutDashboard,
  Evaluation: BarChart3,
  Roadmap: Rocket,
  Links: ExternalLink
};

const flowBySlug: Record<string, string[]> = {
  "edtech-semantic-search": ["Query", "Retrieval", "Reranking", "Results", "Metrics"],
  "knowledge-tracing-simulator": ["Attempts", "Student State", "Tracing Model", "Mastery", "Intervention"],
  "adaptive-practice-engine": ["Mastery", "Candidates", "Scoring", "Constraints", "Next Practice"],
  "rag-doubt-solver": ["Doubt", "Retriever", "Context", "LLM", "Cited Answer"],
  "auto-test-generator": ["Blueprint", "Question Bank", "Constraints", "Test", "Report"],
  "student-analytics-dashboard": ["Events", "Features", "Predictions", "Dashboard", "Insights"]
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
      <ul className="mt-4 grid gap-2 text-sm leading-6 text-muted sm:grid-cols-2">
        {text.split("\n").map((item) => (
          <li
            key={item}
            className="rounded-md border border-border/70 bg-white/[0.02] px-3 py-2"
          >
            {item.replace(/^- /, "")}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{text}</p>
  );
}

function ProjectLink({
  href,
  icon: Icon,
  label,
  pendingLabel
}: {
  href: string;
  icon: typeof ExternalLink;
  label: string;
  pendingLabel: string;
}) {
  const isReady = href && href !== "#";
  const className =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-semibold transition";

  if (!isReady) {
    return (
      <span className={`${className} cursor-default bg-white/[0.02] text-muted`}>
        <Icon className="h-4 w-4" />
        {pendingLabel}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={`${className} bg-white/[0.03] text-foreground hover:border-accentBlue/60`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

function ArchitecturePanel({ slug }: { slug: string }) {
  const steps = flowBySlug[slug] ?? ["Input", "Pipeline", "Model", "API", "Interface"];

  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-accentGreen/30 bg-accentGreen/10">
          <Code2 className="h-4 w-4 text-accentGreen" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Project Architecture</p>
          <p className="text-xs text-muted">Build path and user flow</p>
        </div>
      </div>
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div key={step} className="grid grid-cols-[2rem_1fr] gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-xs font-semibold text-accentBlue">
              {index + 1}
            </div>
            <div className="rounded-md border border-border/80 bg-white/[0.025] px-3 py-2 text-sm text-foreground">
              {step}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function ProjectLayout({
  details,
  summary,
  content
}: {
  details: ProjectDetails;
  summary: string;
  content: string;
}) {
  const sections = parseSections(content).filter((section) => section.heading !== "Links");

  return (
    <div className="space-y-10">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accentGreen">
            Project
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
            {details.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ProjectLink
              href={details.live}
              icon={ExternalLink}
              label="Live Demo"
              pendingLabel="Demo Pending"
            />
            <ProjectLink
              href={details.github}
              icon={Github}
              label="GitHub"
              pendingLabel="Source Pending"
            />
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white/[0.03] px-4 py-2 text-sm font-semibold text-foreground transition hover:border-accentBlue/60"
            >
              Back to Projects
            </Link>
          </div>
        </div>
        <ArchitecturePanel slug={details.slug} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <Target className="mb-4 h-5 w-5 text-accentBlue" />
          <p className="text-sm font-semibold text-foreground">Problem</p>
          <p className="mt-3 text-sm leading-6 text-muted">{details.problem}</p>
        </Card>
        <Card>
          <Bot className="mb-4 h-5 w-5 text-accentPurple" />
          <p className="text-sm font-semibold text-foreground">Key Features</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {details.features.join(" / ")}
          </p>
        </Card>
        <Card>
          <FileCode2 className="mb-4 h-5 w-5 text-accentGreen" />
          <p className="text-sm font-semibold text-foreground">Stack</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {details.stack.join(" / ")}
          </p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {sections.map((section) => {
          const Icon =
            headingIcons[section.heading as keyof typeof headingIcons] ?? Gauge;
          const isWide =
            section.heading === "Architecture" || section.heading === "Features";

          return (
            <Card key={section.heading} className={isWide ? "lg:col-span-2" : undefined}>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background">
                  <Icon className="h-4 w-4 text-accentGreen" />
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

      <div className="rounded-lg border border-border bg-card/55 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">Explore more work</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Related systems across search, personalization, RAG, assessment, and analytics.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accentBlue px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            View Case Studies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

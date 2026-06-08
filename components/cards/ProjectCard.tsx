import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";

type ProjectCardProps = {
  title: string;
  slug: string;
  problem: string;
  features: string[];
  stack: string[];
  live: string;
  github: string;
};

export function ProjectCard({
  title,
  slug,
  problem,
  stack
}: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 flex-1 leading-7 text-muted">{problem}</p>
      <p className="mt-5 text-sm text-muted">{stack.slice(0, 3).join(" / ")}</p>
      <Link
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accentBlue"
        href={`/projects/${slug}`}
      >
        View project <ArrowRight className="h-4 w-4" />
      </Link>
    </Card>
  );
}

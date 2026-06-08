import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";

type CaseStudyCardProps = {
  title: string;
  slug: string;
  problem: string;
  role: string;
  techniques: string[];
  stack: string[];
};

export function CaseStudyCard({
  title,
  slug,
  problem,
  techniques
}: CaseStudyCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 flex-1 leading-7 text-muted">{problem}</p>
      <p className="mt-5 text-sm text-muted">{techniques.slice(0, 3).join(" / ")}</p>
      <Link
        href={`/case-studies/${slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accentBlue"
      >
        Read More <ArrowRight aria-hidden className="h-4 w-4" />
      </Link>
    </Card>
  );
}

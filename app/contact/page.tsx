import { Github, Linkedin, FileText } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hitesh Vamshi for Senior Data Scientist, AI Engineer, ML Engineer, Applied Scientist, Search/Ranking ML, LLM/RAG, and EdTech AI roles."
};

const links = [
  { label: "LinkedIn", href: profile.linkedIn, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Resume", href: profile.resume, icon: FileText }
];

export default function ContactPage() {
  return (
    <main>
      <Section>
        <SectionHeader
          eyebrow="Contact"
          title="Open to senior AI, ML, search, RAG, and EdTech roles."
          description="I am actively looking for Senior Data Scientist, AI Engineer, ML Engineer, Applied Scientist, Search/Ranking ML Engineer, LLM/RAG Engineer, and EdTech AI roles."
        />
        <Card className="max-w-4xl">
          <p className="text-lg leading-8 text-muted">
            I am especially interested in EdTech AI, search and recommendation systems,
            personalized learning, LLM/RAG systems, and applied ML products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-white/[0.03] px-4 py-3 text-sm font-semibold text-foreground transition hover:border-accentBlue/60 hover:bg-white/[0.06]"
                >
                  <Icon aria-hidden className="h-4 w-4 text-accentBlue" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </Card>
      </Section>
    </main>
  );
}

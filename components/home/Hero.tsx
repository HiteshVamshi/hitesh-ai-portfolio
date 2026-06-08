import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

const proof = [
  "IIT Guwahati CSE",
  "5+ years at Embibe",
  "Search, ranking, RAG",
  "Personalized learning"
];

export function Hero() {
  return (
    <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div>
          <p className="mb-5 text-sm font-medium text-accentBlue">
            Senior Data Scientist / AI Engineer
          </p>
          <h1 className="text-balance text-5xl font-semibold tracking-normal text-foreground sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-balance text-2xl font-medium leading-9 text-foreground/90">
            {profile.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Production AI for EdTech: search relevance, knowledge tracing,
            adaptive learning, RAG, and learning analytics.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/resume">View Resume</Button>
            <Button href="/case-studies" variant="secondary">
              Explore Case Studies
            </Button>
            <Button href="/contact" variant="ghost">
              Contact Me
            </Button>
          </div>
          <div className="mt-12 grid gap-3 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {proof.map((item) => (
              <p key={item} className="text-sm text-muted">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

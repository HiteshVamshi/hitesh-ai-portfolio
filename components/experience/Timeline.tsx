import { experience } from "@/data/experience";

export function Timeline() {
  return (
    <div className="space-y-8">
      {experience.map((item) => (
        <div key={item.company} className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <div>
            <p className="text-sm font-semibold text-accentBlue">{item.period}</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">{item.company}</h2>
            <p className="mt-1 text-muted">{item.title}</p>
          </div>
          <div className="border-l border-border pl-6">
            <p className="mb-8 max-w-3xl leading-8 text-muted">{item.summary}</p>
            <div className="space-y-6">
              {item.phases.map((phase) => (
                <div key={phase.name} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border border-accentBlue bg-background" />
                  <h3 className="text-lg font-semibold text-foreground">{phase.name}</h3>
                  <p className="mt-2 leading-7 text-muted">{phase.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

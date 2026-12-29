import { Monitor, Users, Shield, Globe } from 'lucide-react';

const definitions = [
  {
    term: "MIGRANT",
    icon: Globe,
    definition: "A person who moves from one place to another, especially to find work or better living conditions.",
    legalNote: "Voluntary movement, not fleeing persecution",
  },
  {
    term: "REFUGEE",
    icon: Shield,
    definition: "A person who has been forced to leave their country to escape war, persecution, or natural disaster.",
    legalNote: "Protected under the 1951 Refugee Convention",
  },
  {
    term: "ASYLUM SEEKER",
    icon: Users,
    definition: "A person who has left their country and is seeking protection but whose claim for refugee status has not yet been determined.",
    legalNote: "Right to seek asylum is protected under international law",
  },
];

export default function DefinitionZone() {
  return (
    <div className="flex min-h-full items-center px-5 py-8 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3">
        {definitions.map(({ term, icon: Icon, definition, legalNote }, index) => (
          <section key={term} className="flex flex-col gap-4 rounded-lg bg-card p-5 sm:p-6">
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-primary">
              <Icon size={24} className="shrink-0" />
              <span>
                <span className="block font-mono text-xs font-medium text-muted-foreground">
                  TERMINAL 0{index + 1}
                </span>
                {term}
              </span>
            </h3>
            <p className="leading-relaxed">{definition}</p>
            <p className="mt-auto rounded bg-primary/10 p-3 text-sm text-primary">
              <Monitor size={15} className="mr-2 inline" />
              {legalNote}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

import { CheckCircle, Sparkles, FileText, Heart } from 'lucide-react';

// Helper function to get ordinal suffix (1st, 2nd, 3rd, etc.)
const getOrdinalSuffix = (n: number): string => {
  const j = n % 10;
  const k = n % 100;
  if (j === 1 && k !== 11) return 'st';
  if (j === 2 && k !== 12) return 'nd';
  if (j === 3 && k !== 13) return 'rd';
  return 'th';
};

interface InformedCitizenProps {
  surveyData: {
    socialMediaReliance: number;
    knowledgeGap: number;
    healthcareWorkforce: number;
    economicImpact: string;
  };
  userVisitNumber: number;
}

export default function InformedCitizen({ surveyData, userVisitNumber }: InformedCitizenProps) {
  const factsDiscovered = [
    { icon: Sparkles, text: `${surveyData.socialMediaReliance}% rely on social media for migration news`, category: "Media Literacy" },
    { icon: FileText, text: "Legal distinctions between Migrant, Refugee, and Asylum Seeker", category: "Definitions" },
    { icon: CheckCircle, text: `Migrants contribute ${surveyData.economicImpact} to the economy`, category: "Economics" },
    { icon: Heart, text: "Article 14: The right to seek asylum is universal", category: "Human Rights" },
  ];

  return (
    <div className="flex min-h-full items-center px-5 py-8 sm:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <p className="mb-2 text-center font-mono text-sm text-primary">JOURNEY COMPLETE</p>
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-foreground text-glow-blue md:text-4xl">
          YOU ARE NOW INFORMED
        </h2>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {factsDiscovered.map(({ category, text, icon: Icon }) => (
            <section key={category} className="flex items-start gap-3">
              <Icon size={22} className="shrink-0 text-primary" />
              <div>
                <h3 className="mb-1 font-semibold text-primary">{category}</h3>
                <p className="text-foreground">{text}</p>
              </div>
            </section>
          ))}
        </div>
        {userVisitNumber > 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            You are the {userVisitNumber.toLocaleString()}{getOrdinalSuffix(userVisitNumber)} visitor! Share to reach more.
          </p>
        )}
      </div>
    </div>
  );
}

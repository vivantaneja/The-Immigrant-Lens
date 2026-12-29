import { Building2, TrendingUp, Heart, Briefcase, GraduationCap } from 'lucide-react';

interface EconomicRealityProps {
  surveyData: {
    healthcareWorkforce: number;
    economicImpact: string;
    taxContribution: string;
    businessOwnership: number;
  };
}

const buildings = [
  {
    height: 200,
    width: 60,
    icon: Heart,
    stat: "Healthcare",
    getValue: (data: EconomicRealityProps['surveyData']) => `${data.healthcareWorkforce}%`,
    label: "of healthcare workforce"
  },
  {
    height: 280,
    width: 80,
    icon: TrendingUp,
    stat: "Economic Impact",
    getValue: (data: EconomicRealityProps['surveyData']) => data.economicImpact,
    label: "annual contribution"
  },
  {
    height: 240,
    width: 70,
    icon: Briefcase,
    stat: "Tax Revenue",
    getValue: (data: EconomicRealityProps['surveyData']) => data.taxContribution,
    label: "in taxes paid"
  },
  {
    height: 180,
    width: 55,
    icon: GraduationCap,
    stat: "Business Owners",
    getValue: (data: EconomicRealityProps['surveyData']) => `${data.businessOwnership}%`,
    label: "higher rate than natives"
  },
  {
    height: 220,
    width: 65,
    icon: Building2,
    stat: "Innovation",
    getValue: () => "40%",
    label: "of Fortune 500 founded by immigrants"
  },
];

export default function EconomicReality({ surveyData }: EconomicRealityProps) {
  return (
    <div className="flex min-h-full items-center px-4 py-6 lg:items-end lg:pb-0">
      <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-5 lg:items-end lg:gap-4">
        {buildings.map(({ stat, icon: Icon, getValue, label, width, height }) => (
          <section
            key={stat}
            className="flex items-end gap-4 lg:flex-col lg:items-center lg:gap-5 lg:text-center"
          >
            <div className="min-w-0 flex-1 self-center">
              <h3 className="flex items-center gap-2 text-sm text-muted-foreground lg:justify-center">
                <Icon size={16} className="shrink-0 text-primary" />
                {stat}
              </h3>
              <p className="my-1 font-display text-2xl font-bold tabular-nums text-primary">
                {getValue(surveyData)}
              </p>
              <p className="text-sm">{label}</p>
            </div>
            <div
              aria-hidden="true"
              className="tower grid shrink-0 grid-cols-3 gap-1 p-2"
              style={{ width, height: `min(${height}px, ${height / 7}svh)` }}
            >
              {Array.from({ length: Math.floor(height / 10) }, (_, index) => (
                <div key={index} className={index % 4 === 1 ? 'bg-muted/40' : 'bg-primary/40'} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

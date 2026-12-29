import { Facebook, Instagram, MessageCircle, Radio, Twitter, Youtube } from 'lucide-react';

const headlines = [
  { text: 'MIGRANTS TAKING JOBS', icon: Twitter, isMyth: true },
  { text: 'EXPERTS DISAGREE', icon: Radio, isMyth: false },
  { text: 'BORDER CRISIS WORSENS', icon: Youtube, isMyth: true },
  { text: 'CRIME RATES LINKED TO…', icon: Facebook, isMyth: true },
  { text: 'NEW STUDY REVEALS…', icon: Instagram, isMyth: false },
  { text: 'ECONOMIC BURDEN?', icon: MessageCircle, isMyth: true },
];

function Headlines({ start }: { start: number }) {
  return (
    <div className="headlines" aria-hidden="true">
      {headlines.slice(start, start + 3).map(({ text, icon: Icon, isMyth }, index) => (
        <div
          key={text}
          className={`headline flex items-center gap-2 font-mono text-xs ${isMyth ? 'text-destructive' : 'text-muted-foreground'}`}
          style={{ animationDelay: `-${index + start}s` }}
        >
          <Icon size={18} />
          {isMyth && <strong>MYTH</strong>}
          {text}
        </div>
      ))}
    </div>
  );
}

export default function InformationStorm() {
  return (
    <div className="flex min-h-full flex-col justify-evenly gap-7 px-4 py-6 text-center">
      <Headlines start={0} />
      <div>
        <h1 className="mx-auto max-w-[16ch] font-display text-[clamp(1.65rem,6.6vw,5.75rem)] font-bold leading-tight text-glow-blue">
          THE IMMIGRANT LENS
        </h1>
        <p className="mt-4 font-mono text-xs tracking-widest text-primary sm:text-base">
          A FACT-FINDING JOURNEY
        </p>
      </div>
      <Headlines start={3} />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const mythsAndFacts = [
  {
    myth: "Migrants don't pay taxes",
    fact: "Migrants contribute billions in taxes annually, often without accessing benefits",
  },
  {
    myth: "They take jobs from citizens",
    fact: "Studies show migrants often fill labor gaps and create new jobs through entrepreneurship",
  },
  {
    myth: "Most migrants are undocumented",
    fact: "The vast majority of migrants hold legal status in their host countries",
  },
  {
    myth: "Refugees choose wealthy countries",
    fact: "85% of refugees are hosted by developing countries neighboring their homeland",
  },
];

export default function HumanRightsLab() {
  const [activeMyth, setActiveMyth] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => { if (preference.matches) setPlaying(false); };
    preference.addEventListener('change', stop);
    return () => preference.removeEventListener('change', stop);
  }, []);

  useEffect(() => {
    if (!playing) return;
    // Keep each pair available to read. CSS handles the moving scan, not React.
    const next = window.setTimeout(() => {
      setActiveMyth(index => (index + 1) % mythsAndFacts.length);
    }, 12000);
    return () => window.clearTimeout(next);
  }, [activeMyth, playing]);

  const step = (direction: number) => {
    setPlaying(false);
    setActiveMyth(index => (index + direction + mythsAndFacts.length) % mythsAndFacts.length);
  };

  return (
    <div className="flex min-h-full items-center px-4 py-2 sm:py-6">
      <section className="mx-auto w-full max-w-2xl rounded-xl bg-card px-6 py-4 sm:px-10 sm:py-8">
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <h3 className="font-mono text-xs text-muted-foreground">
            PERSPECTIVE SCANNER
            <span className="block">{activeMyth + 1} / {mythsAndFacts.length}</span>
          </h3>
          <button
            className="rounded-md py-3 text-sm font-medium text-primary underline underline-offset-4"
            onClick={() => setPlaying(prev => !prev)}
          >
            {playing ? 'Pause scan' : 'Play scan'}
          </button>
        </div>
        {/* Reserve space for the longest pair so the controls do not jump. */}
        <div className="my-4 grid" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          {mythsAndFacts.map(({ myth, fact }, index) => (
            <div
              key={myth}
              className={`scanner space-y-6 ${activeMyth === index ? 'is-active' : 'invisible'}`}
              aria-hidden={activeMyth !== index}
              data-playing={playing}
            >
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-destructive">
                  <XCircle size={16} /> MYTH
                </p>
                <blockquote className="text-lg font-medium sm:text-xl">{myth}</blockquote>
              </div>
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
                  <CheckCircle size={16} /> FACT
                </p>
                <blockquote className="text-lg font-medium sm:text-xl">{fact}</blockquote>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="rounded-md bg-secondary px-3 py-3 text-sm font-medium hover:bg-primary/20"
            onClick={() => step(-1)}
          >
            Previous myth
          </button>
          <button
            className="rounded-md bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground hover:bg-neon-blue"
            onClick={() => step(1)}
          >
            Next myth
          </button>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState, useCallback, useRef } from 'react';
import WalkingCharacter from '@/components/WalkingCharacter';
import ParallaxBackground from '@/components/ParallaxBackground';
import InformationStorm from '@/components/levels/InformationStorm';
import DefinitionZone from '@/components/levels/DefinitionZone';
import EconomicReality from '@/components/levels/EconomicReality';
import HumanRightsLab from '@/components/levels/HumanRightsLab';
import InformedCitizen from '@/components/levels/InformedCitizen';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Survey data - Replace with your actual data
const surveyData = {
  socialMediaReliance: 73,
  knowledgeGap: 68,
  healthcareWorkforce: 18,
  economicImpact: "€12.6B",
  taxContribution: "€4.2B",
  businessOwnership: 23,
};

const levels = [
  { title: 'The Information Storm', description: 'Navigate through the chaos of misinformation' },
  { title: 'The Definition Zone', description: 'Learn the legal distinctions between migration terms' },
  { title: 'The Economic Reality', description: 'Explore the economic contributions of migrants' },
  { title: 'The Human Rights Lab', description: 'Compare myths with facts in the perspective scanner' },
  { title: 'The Informed Citizen', description: 'Review your discoveries and share verified information' },
];

const Index = () => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [isWalking, setIsWalking] = useState(false);
  const previousLevel = useRef(currentLevel);
  const [userVisitNumber, setUserVisitNumber] = useState(0);
  const level = levels[currentLevel - 1];
  const progress = (currentLevel - 1) / (levels.length - 1);

  const counted = useRef(false);
  useEffect(() => {
    if (import.meta.env.VITE_VISIT_COUNTER !== 'netlify' || counted.current) return;
    counted.current = true;
    // A missing counter is preferable to a local estimate of site-wide visits.
    fetch('/.netlify/functions/increment-visits', {
      method: 'POST',
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
    }).then(async response => {
      if (!response.ok) return;
      const data = await response.json();
      if (Number.isSafeInteger(data.count) && data.count > 0) setUserVisitNumber(data.count);
    }).catch(() => { /* Keep the journey available offline. */ });
  }, []);

  useEffect(() => {
    if (previousLevel.current === currentLevel) return;
    previousLevel.current = currentLevel;
    if (document.activeElement === document.body) document.getElementById('stage')?.focus({ preventScroll: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsWalking(false);
      return;
    }
    setIsWalking(true);
    const stopWalking = window.setTimeout(() => setIsWalking(false), 500);
    return () => window.clearTimeout(stopWalking);
  }, [currentLevel]);

  const navigate = useCallback((step: number) => {
    setCurrentLevel(prev => Math.min(levels.length, Math.max(1, prev + step)));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable], [role="slider"]')) return;
      // Preserve vertical scrolling for longer levels and magnified text.
      const stage = document.getElementById('stage');
      if (stage && stage.scrollHeight > stage.clientHeight && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
        event.preventDefault();
        stage.scrollBy({ top: event.key === 'ArrowUp' ? -60 : 60 });
        return;
      }
      if (event.repeat) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        navigate(1);
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        navigate(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <div className="journey">
      <ParallaxBackground scrollProgress={progress} />
      {/* Only the active level participates in layout, motion and keyboard navigation. */}
      <main
        key={currentLevel}
        id="stage"
        tabIndex={0}
        aria-labelledby="level-title"
        className="stage relative min-h-0 overflow-y-auto"
      >
        {currentLevel === 1 && <InformationStorm />}
        {currentLevel === 2 && <DefinitionZone />}
        {currentLevel === 3 && <EconomicReality surveyData={surveyData} />}
        {currentLevel === 4 && <HumanRightsLab />}
        {currentLevel === 5 && <InformedCitizen surveyData={surveyData} userVisitNumber={userVisitNumber} />}
      </main>

      <div className="trail relative pointer-events-none" aria-hidden="true">
        <div
          className="traveller"
          style={{ transform: `translateX(calc(${progress} * (90vw - var(--traveller-width))))` }}
        >
          <WalkingCharacter isWalking={isWalking} />
        </div>
      </div>

      <footer className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6">
        <div className="min-w-0 flex-1 basis-64" aria-live="polite" aria-atomic="true">
          <p className="font-mono text-xs text-primary">LEVEL 0{currentLevel} / 0{levels.length}</p>
          <h2 id="level-title" className="mt-1 font-display text-base font-semibold uppercase sm:text-xl lg:text-2xl">
            {level.title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{level.description}</p>
        </div>
        <nav className="flex items-center gap-3" aria-label="Slide navigation">
          <span className="font-mono text-xs text-muted-foreground sm:mr-2">USE ARROWS</span>
          <button
            onClick={() => navigate(-1)}
            aria-disabled={currentLevel === 1}
            className="slide-control"
            aria-label="Previous slide"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => navigate(1)}
            aria-disabled={currentLevel === levels.length}
            className="slide-control"
            aria-label="Next slide"
          >
            <ChevronRight size={22} />
          </button>
        </nav>
      </footer>
    </div>
  );
};

export default Index;

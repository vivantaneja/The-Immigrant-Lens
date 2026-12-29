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

  // Increment once on load and show the result on the final level.
  useEffect(() => {
    const incrementVisit = async () => {
      // Fallback to localStorage for local development
      const incrementLocalVisit = () => {
        try {
          const stored = localStorage.getItem('visitCount');
          const currentCount = stored ? parseInt(stored, 10) : 0;
          if (isNaN(currentCount)) {
            localStorage.setItem('visitCount', '0');
            setUserVisitNumber(0);
            return;
          }
          const newCount = currentCount + 1;
          localStorage.setItem('visitCount', newCount.toString());
          console.log('Visit count (localStorage):', currentCount, '->', newCount);
          setUserVisitNumber(newCount);
        } catch (e) {
          console.error('localStorage error:', e);
          setUserVisitNumber(0);
        }
      };

      try {
        // Add cache-busting timestamp to ensure fresh request on every refresh
        const timestamp = Date.now();
        const url = `/.netlify/functions/increment-visits?_t=${timestamp}`;

        console.log('Attempting to increment visit count via API...');

        // POST increments the count and returns the new value
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
          },
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: Failed to increment visit count`);
        }

        const data = await response.json();
        const newCount = data.count ?? 0;

        console.log('Visit count incremented to:', newCount);

        // Update with the new incremented count
        setUserVisitNumber(newCount);
      } catch (error) {
        console.warn('API call failed, using localStorage fallback:', error);

        // Fallback to localStorage for local dev
        incrementLocalVisit();
      }
    };

    // Increment on every page load/refresh
    incrementVisit();
  }, []);

  useEffect(() => {
    if (previousLevel.current === currentLevel) return;
    previousLevel.current = currentLevel;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setIsWalking(true);
    const stopWalking = window.setTimeout(() => setIsWalking(false), 500);
    return () => window.clearTimeout(stopWalking);
  }, [currentLevel]);

  const navigate = useCallback((step: number) => {
    setCurrentLevel(prev => Math.min(levels.length, Math.max(1, prev + step)));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
      // Preserve vertical scrolling for longer levels and magnified text.
      const stage = document.getElementById('stage');
      if (stage && stage.scrollHeight > stage.clientHeight && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
        event.preventDefault();
        stage.scrollBy({ top: event.key === 'ArrowUp' ? -60 : 60 });
        return;
      }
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

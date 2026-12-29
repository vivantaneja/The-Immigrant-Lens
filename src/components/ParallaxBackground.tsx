interface ParallaxBackgroundProps {
  scrollProgress: number;
}

export default function ParallaxBackground({ scrollProgress }: ParallaxBackgroundProps) {
  return (
    <div className="night-sky pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500"
        style={{ transform: `translateY(${-scrollProgress * 24}px)` }}
      >
        {Array.from({ length: 28 }, (_, index) => (
          <span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-foreground/20"
            style={{
              left: `${(index * 17) % 100}%`,
              top: `${(index * 23) % 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

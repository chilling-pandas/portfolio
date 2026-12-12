"use client";

type ProjectTechMarqueeProps = {
  items: string[];
  reverse?: boolean;
  speedSec?: number;
};

export function ProjectTechMarquee({
  items,
  reverse = false,
  speedSec = 18,
}: ProjectTechMarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div
      className="tech-marquee"
      style={
        {
          "--duration": `${speedSec}s`,
          "--direction": reverse ? "reverse" : "normal",
        } as React.CSSProperties
      }
    >
      <div className="tech-marquee__track">
        {repeated.map((tech, idx) => (
          <span
            key={`${tech}-${idx}`}
            aria-hidden={idx >= items.length}
            className="shrink-0 whitespace-nowrap rounded border border-line px-2 py-0.5 font-mono text-xs text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
const POINTS = 48;
const RINGS = 13;

/** A closed, slightly irregular ring, like a growth ring or a contour line. */
function ring(cx: number, cy: number, index: number) {
  const radius = 56 + index * 46;
  const points = Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * Math.PI * 2;
    const wobble = 1 + 0.13 * Math.sin(3 * angle + index * 0.32) + 0.07 * Math.sin(5 * angle - index * 0.45 + 1.3);
    return [cx + Math.cos(angle) * radius * wobble, cy + Math.sin(angle) * radius * wobble];
  });
  // Curving through the midpoints keeps the line smooth. Rounded so server and browser print the same path.
  const mid = (a: number[], b: number[]) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  const curves = points.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, points[(i + 1) % POINTS])}`);
  return `M${mid(points[POINTS - 1], points[0])}${curves.join("")}Z`;
}

const PATHS = [
  [40, 90],
  [1400, 620],
].flatMap(([cx, cy]) => Array.from({ length: RINGS }, (_, i) => ring(cx, cy, i)));

/** Decorative hero backdrop: a soft light behind the headline and rings that fade out around the text. */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgb(16_185_129/0.16),transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgb(16_185_129/0.22),transparent_72%)]" />
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        className="absolute inset-0 h-full w-full text-emerald-700/20 [mask-image:radial-gradient(ellipse_55%_65%_at_50%_45%,transparent_40%,black_100%)] dark:text-emerald-400/20"
      >
        {PATHS.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </div>
  );
}

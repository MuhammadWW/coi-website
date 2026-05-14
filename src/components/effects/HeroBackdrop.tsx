import { cn } from "@/lib/utils";

interface HeroBackdropProps {
  className?: string;
  /** Visual intensity (opacity) of the illustration. 0..1 */
  intensity?: number;
}

/**
 * Massive isometric datacenter line-illustration designed to sit behind the
 * hero copy. Pure SVG, server-renderable, no JS. The illustration fills the
 * available area and is centered horizontally; the right portion is intended
 * to sit beneath the foreground graphic (e.g. globe).
 */
export function HeroBackdrop({
  className,
  intensity = 0.65,
}: HeroBackdropProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {/* faint horizon vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 50% 30%, rgba(15,15,15,0.04), rgba(15,15,15,0) 60%)",
        }}
      />

      {/* the SVG itself */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ opacity: intensity }}
      >
        <defs>
          {/* fade the whole illustration out toward the top + sides */}
          <radialGradient id="hbd-fade" cx="50%" cy="60%" r="70%">
            <stop offset="0%" stopColor="#000" stopOpacity="1" />
            <stop offset="60%" stopColor="#000" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <mask id="hbd-mask">
            <rect width="1600" height="900" fill="url(#hbd-fade)" />
          </mask>

          <linearGradient id="hbd-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0" />
            <stop offset="50%" stopColor="#0a0a0a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="hbd-rack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="hbd-glow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0" />
            <stop offset="50%" stopColor="#0a0a0a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g mask="url(#hbd-mask)" stroke="#0a0a0a" fill="none">
          {/* === isometric floor grid (perspective) === */}
          {/* horizontal floor lines receding toward center vanishing point */}
          <g strokeWidth="1" strokeOpacity="0.18">
            {Array.from({ length: 18 }).map((_, i) => {
              const t = i / 17;
              const y = 560 + t * 320; // floor band 560..880
              const inset = (1 - t) * 380; // narrower in distance
              return (
                <line
                  key={`hf-${i}`}
                  x1={inset}
                  y1={y}
                  x2={1600 - inset}
                  y2={y}
                />
              );
            })}
          </g>

          {/* perspective rails — converge to vanishing point near top-center */}
          <g strokeWidth="1" strokeOpacity="0.16">
            {Array.from({ length: 24 }).map((_, i) => {
              const x = (i / 23) * 1600;
              const vx = 800; // vanishing x
              const vy = 540; // vanishing y (top of floor)
              return <line key={`hr-${i}`} x1={x} y1={880} x2={vx} y2={vy} />;
            })}
          </g>

          {/* faint ground gradient slab to soften it */}
          <rect x="0" y="540" width="1600" height="360" fill="url(#hbd-floor)" />
        </g>

        {/* === server rack rows (isometric blocks lining both sides) === */}
        <g stroke="#0a0a0a" strokeOpacity="0.65" strokeWidth="1.1">
          {/* left-hand rack row — receding into distance */}
          {Array.from({ length: 8 }).map((_, i) => {
            const t = i / 7;
            const scale = 1 - t * 0.62; // distant racks smaller
            const baseX = 80 + t * 480; // recede toward center
            const baseY = 760 - t * 180; // rise as they recede
            const w = 140 * scale;
            const h = 220 * scale;
            const depth = 70 * scale;
            return (
              <g key={`lr-${i}`}>
                {/* rack front face */}
                <rect
                  x={baseX}
                  y={baseY - h}
                  width={w}
                  height={h}
                  fill="url(#hbd-rack)"
                />
                {/* top face (parallelogram) */}
                <polygon
                  points={`${baseX},${baseY - h} ${baseX + w},${baseY - h} ${baseX + w + depth},${baseY - h - depth * 0.6} ${baseX + depth},${baseY - h - depth * 0.6}`}
                  fill="#0a0a0a"
                  fillOpacity="0.18"
                />
                {/* side face */}
                <polygon
                  points={`${baseX + w},${baseY - h} ${baseX + w + depth},${baseY - h - depth * 0.6} ${baseX + w + depth},${baseY - depth * 0.6} ${baseX + w},${baseY}`}
                  fill="#0a0a0a"
                  fillOpacity="0.32"
                />
                {/* horizontal U-divisions on the front */}
                {Array.from({ length: 12 }).map((_, j) => {
                  const yy = baseY - h + ((j + 1) * h) / 13;
                  return (
                    <line
                      key={`lr-${i}-d-${j}`}
                      x1={baseX + 4}
                      y1={yy}
                      x2={baseX + w - 4}
                      y2={yy}
                      strokeOpacity="0.35"
                      strokeWidth="0.7"
                    />
                  );
                })}
                {/* a couple of blade rows accent */}
                <rect
                  x={baseX + 6}
                  y={baseY - h * 0.78}
                  width={w - 12}
                  height={h * 0.06}
                  fill="#0a0a0a"
                  fillOpacity="0.35"
                />
                <rect
                  x={baseX + 6}
                  y={baseY - h * 0.42}
                  width={w - 12}
                  height={h * 0.05}
                  fill="#0a0a0a"
                  fillOpacity="0.3"
                />
              </g>
            );
          })}

          {/* right-hand rack row — mirror */}
          {Array.from({ length: 8 }).map((_, i) => {
            const t = i / 7;
            const scale = 1 - t * 0.62;
            const baseX = 1520 - t * 480 - 140 * scale;
            const baseY = 760 - t * 180;
            const w = 140 * scale;
            const h = 220 * scale;
            const depth = 70 * scale;
            return (
              <g key={`rr-${i}`}>
                <rect
                  x={baseX}
                  y={baseY - h}
                  width={w}
                  height={h}
                  fill="url(#hbd-rack)"
                />
                <polygon
                  points={`${baseX},${baseY - h} ${baseX + w},${baseY - h} ${baseX - depth + w},${baseY - h - depth * 0.6} ${baseX - depth},${baseY - h - depth * 0.6}`}
                  fill="#0a0a0a"
                  fillOpacity="0.18"
                />
                <polygon
                  points={`${baseX},${baseY - h} ${baseX - depth},${baseY - h - depth * 0.6} ${baseX - depth},${baseY - depth * 0.6} ${baseX},${baseY}`}
                  fill="#0a0a0a"
                  fillOpacity="0.32"
                />
                {Array.from({ length: 12 }).map((_, j) => {
                  const yy = baseY - h + ((j + 1) * h) / 13;
                  return (
                    <line
                      key={`rr-${i}-d-${j}`}
                      x1={baseX + 4}
                      y1={yy}
                      x2={baseX + w - 4}
                      y2={yy}
                      strokeOpacity="0.35"
                      strokeWidth="0.7"
                    />
                  );
                })}
                <rect
                  x={baseX + 6}
                  y={baseY - h * 0.78}
                  width={w - 12}
                  height={h * 0.06}
                  fill="#0a0a0a"
                  fillOpacity="0.35"
                />
                <rect
                  x={baseX + 6}
                  y={baseY - h * 0.42}
                  width={w - 12}
                  height={h * 0.05}
                  fill="#0a0a0a"
                  fillOpacity="0.3"
                />
              </g>
            );
          })}
        </g>

        {/* === overhead cable / cooling trays — receding === */}
        <g stroke="#0a0a0a" strokeOpacity="0.35" strokeWidth="1">
          {Array.from({ length: 4 }).map((_, i) => {
            const y = 240 + i * 30;
            const inset = 360 - i * 60;
            return (
              <g key={`tray-${i}`}>
                <line x1={inset} y1={y} x2={1600 - inset} y2={y} />
                {/* trusses */}
                {Array.from({ length: 14 }).map((_, j) => {
                  const x = inset + ((1600 - 2 * inset) * j) / 13;
                  return (
                    <line
                      key={`tray-${i}-t-${j}`}
                      x1={x}
                      y1={y}
                      x2={x}
                      y2={y + 8}
                      strokeOpacity="0.22"
                    />
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* === central data flow lines (subtle accent) === */}
        <g stroke="#0a0a0a" fill="none">
          <path
            d="M 0 720 C 380 720 480 540 800 540 C 1120 540 1220 720 1600 720"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          <path
            d="M 0 760 C 420 760 520 600 800 600 C 1080 600 1180 760 1600 760"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </g>

        {/* === horizon line glow === */}
        <rect x="0" y="538" width="1600" height="1.5" fill="url(#hbd-glow)" />

        {/* === blueprint corner registration marks === */}
        <g stroke="#0a0a0a" strokeOpacity="0.45" strokeWidth="1" fill="none">
          {[
            [40, 40],
            [1560, 40],
            [40, 860],
            [1560, 860],
          ].map(([x, y], i) => (
            <g key={`reg-${i}`}>
              <circle cx={x} cy={y} r="6" />
              <line x1={x - 14} y1={y} x2={x - 8} y2={y} />
              <line x1={x + 8} y1={y} x2={x + 14} y2={y} />
              <line x1={x} y1={y - 14} x2={x} y2={y - 8} />
              <line x1={x} y1={y + 8} x2={x} y2={y + 14} />
            </g>
          ))}
        </g>

        {/* === blueprint legend ticks (top-left) === */}
        <g
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fill="#0a0a0a"
          fillOpacity="0.5"
          fontSize="10"
          letterSpacing="2"
        >
          <text x="60" y="64">CO+I · DC-PLAN · v.16</text>
          <text x="60" y="80" fillOpacity="0.35">N · E · S · W</text>
          <text x="1428" y="64" textAnchor="end">SCALE 1:240</text>
          <text x="1540" y="64" textAnchor="end">SHEET 01 / 12</text>
        </g>
      </svg>
    </div>
  );
}

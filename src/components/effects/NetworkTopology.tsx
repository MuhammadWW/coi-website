import { cn } from "@/lib/utils";

interface NetworkTopologyProps {
  className?: string;
}

// 9 nodes laid out as a soft mesh; positions tuned to look organic, not grid-y.
const NODES: Array<{ id: string; x: number; y: number; label?: string; size?: number }> = [
  { id: "us-w", x: 90, y: 230, label: "US West", size: 7 },
  { id: "us-e", x: 235, y: 175, label: "US East", size: 9 },
  { id: "eu", x: 405, y: 145, label: "EU", size: 8 },
  { id: "me", x: 540, y: 220, label: "ME", size: 6 },
  { id: "in", x: 620, y: 305, label: "India", size: 7 },
  { id: "ap", x: 710, y: 235, label: "Asia Pac", size: 9 },
  { id: "au", x: 760, y: 380, label: "AU", size: 7 },
  { id: "br", x: 250, y: 405, label: "Brazil", size: 6 },
  { id: "af", x: 460, y: 410, label: "Africa", size: 6 },
];

const EDGES: Array<[string, string]> = [
  ["us-w", "us-e"],
  ["us-w", "ap"],
  ["us-e", "eu"],
  ["us-e", "br"],
  ["eu", "me"],
  ["eu", "af"],
  ["me", "in"],
  ["in", "ap"],
  ["ap", "au"],
  ["us-w", "br"],
  ["af", "in"],
  ["us-e", "ap"],
];

function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function curvePath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  // Bow the curve away from the line for a global-arc feel.
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const nx = -dy / dist;
  const ny = dx / dist;
  const lift = Math.min(60, dist * 0.18);
  const cx = mx + nx * lift;
  const cy = my + ny * lift;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export function NetworkTopology({ className }: NetworkTopologyProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <svg
        viewBox="0 0 840 480"
        className="h-auto w-full"
        role="img"
        aria-label="Animated diagram of CO+I global network connections"
      >
        <defs>
          <radialGradient id="nt-node" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0a0a0a" stopOpacity="1" />
            <stop offset="60%" stopColor="#0a0a0a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nt-pulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0a0a0a" stopOpacity="1" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nt-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0" />
            <stop offset="50%" stopColor="#0a0a0a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* faint grid */}
        <g stroke="rgba(15,15,15,0.04)" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v-${i}`} x1={(i + 1) * 84} y1={0} x2={(i + 1) * 84} y2={480} />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h-${i}`} x1={0} y1={(i + 1) * 80} x2={840} y2={(i + 1) * 80} />
          ))}
        </g>

        {/* edges */}
        <g fill="none" stroke="rgba(15,15,15,0.18)" strokeWidth="1.25">
          {EDGES.map(([a, b], i) => {
            const na = nodeById(a);
            const nb = nodeById(b);
            const d = curvePath(na.x, na.y, nb.x, nb.y);
            return (
              <g key={`${a}-${b}`}>
                <path d={d} />
                {/* traveling pulse */}
                <circle r="3" fill="url(#nt-pulse)">
                  <animateMotion
                    dur={`${4 + (i % 4) * 0.8}s`}
                    repeatCount="indefinite"
                    begin={`${(i * 0.45) % 4}s`}
                    path={d}
                  />
                </circle>
                <circle r="2" fill="#0a0a0a" opacity="0.85">
                  <animateMotion
                    dur={`${4 + (i % 4) * 0.8}s`}
                    repeatCount="indefinite"
                    begin={`${(i * 0.45) % 4}s`}
                    path={d}
                  />
                </circle>
              </g>
            );
          })}
        </g>

        {/* nodes */}
        <g>
          {NODES.map((n) => (
            <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
              <circle r={(n.size ?? 7) + 14} fill="url(#nt-node)" opacity="0.18" />
              <circle r={(n.size ?? 7) + 6} fill="rgba(255,255,255,0.85)" stroke="rgba(15,15,15,0.12)" />
              <circle r={n.size ?? 7} fill="#0a0a0a" />
              <circle r={(n.size ?? 7) + 2} fill="none" stroke="rgba(15,15,15,0.22)">
                <animate
                  attributeName="r"
                  values={`${(n.size ?? 7) + 2};${(n.size ?? 7) + 18};${(n.size ?? 7) + 2}`}
                  dur="3.4s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.4;0;0.4"
                  dur="3.4s"
                  repeatCount="indefinite"
                />
              </circle>
              {n.label && (
                <text
                  y={(n.size ?? 7) + 28}
                  textAnchor="middle"
                  fontFamily="ui-sans-serif, system-ui"
                  fontSize="11"
                  fontWeight="500"
                  letterSpacing="0.12em"
                  fill="rgba(15,15,15,0.55)"
                  style={{ textTransform: "uppercase" }}
                >
                  {n.label}
                </text>
              )}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

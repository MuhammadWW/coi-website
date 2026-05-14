import { cn } from "@/lib/utils";

interface DatacenterCutawayProps {
  className?: string;
}

/**
 * Stylized cross-section illustration of a hyperscale datacenter showing the
 * four operating layers (roof / racks / cooling / power) with subtle motion.
 * Pure SVG + CSS — no canvas, server-renderable.
 */
export function DatacenterCutaway({ className }: DatacenterCutawayProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <svg
        viewBox="0 0 800 600"
        className="h-auto w-full"
        role="img"
        aria-label="Cross-section illustration of a CO+I datacenter showing roof solar, server racks, cooling, and power layers"
      >
        <defs>
          <linearGradient id="dc-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(15,15,15,0)" />
            <stop offset="100%" stopColor="rgba(15,15,15,0.04)" />
          </linearGradient>
          <linearGradient id="dc-floor" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
          </linearGradient>
          <linearGradient id="dc-rack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>
          <linearGradient id="dc-pipe" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(15,15,15,0)" />
            <stop offset="50%" stopColor="rgba(15,15,15,0.45)" />
            <stop offset="100%" stopColor="rgba(15,15,15,0)" />
          </linearGradient>
          <linearGradient id="dc-power" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(15,15,15,0.6)" />
            <stop offset="50%" stopColor="rgba(15,15,15,0.15)" />
            <stop offset="100%" stopColor="rgba(15,15,15,0.6)" />
          </linearGradient>
        </defs>

        <rect width="800" height="600" fill="url(#dc-bg)" />

        {/* Building shell */}
        <g>
          {/* Side cliffs (extruded depth) */}
          <polygon points="40,120 80,80 80,540 40,580" fill="rgba(15,15,15,0.06)" />
          <polygon points="760,120 720,80 720,540 760,580" fill="rgba(15,15,15,0.06)" />

          {/* Roof line */}
          <path
            d="M 80 120 L 720 120"
            stroke="rgba(15,15,15,0.4)"
            strokeWidth="2"
          />

          {/* Outer rectangle */}
          <rect
            x="80"
            y="120"
            width="640"
            height="420"
            fill="rgba(255,255,255,0.4)"
            stroke="rgba(15,15,15,0.18)"
            strokeWidth="1.5"
          />
        </g>

        {/* Layer dividers + labels */}
        <g
          fontFamily="ui-sans-serif, system-ui"
          fontSize="10"
          letterSpacing="0.2em"
          fill="rgba(15,15,15,0.55)"
          style={{ textTransform: "uppercase" }}
          fontWeight="500"
        >
          <line x1="80" y1="220" x2="720" y2="220" stroke="rgba(15,15,15,0.12)" />
          <line x1="80" y1="380" x2="720" y2="380" stroke="rgba(15,15,15,0.12)" />
          <line x1="80" y1="470" x2="720" y2="470" stroke="rgba(15,15,15,0.12)" />

          <text x="92" y="138">01 · ROOF / SOLAR</text>
          <text x="92" y="238">02 · SERVER HALL</text>
          <text x="92" y="398">03 · COOLING</text>
          <text x="92" y="488">04 · POWER</text>
        </g>

        {/* 01 ROOF: solar panels */}
        <g>
          {Array.from({ length: 14 }).map((_, i) => {
            const x = 110 + i * 42;
            return (
              <g key={`solar-${i}`}>
                <polygon
                  points={`${x},170 ${x + 30},150 ${x + 38},170 ${x + 8},190`}
                  fill="rgba(15,15,15,0.18)"
                  stroke="rgba(15,15,15,0.45)"
                  strokeWidth="0.75"
                />
                <line
                  x1={x + 7}
                  y1={170}
                  x2={x + 30}
                  y2={158}
                  stroke="rgba(15,15,15,0.35)"
                  strokeWidth="0.5"
                />
              </g>
            );
          })}
        </g>

        {/* 02 SERVER HALL: rack grid with blinking LEDs */}
        <g>
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 110 + i * 32;
            return (
              <g key={`rack-${i}`}>
                <rect x={x} y={252} width="22" height="118" fill="url(#dc-rack)" rx="2" />
                {/* LEDs */}
                {Array.from({ length: 6 }).map((_, j) => (
                  <rect
                    key={`led-${i}-${j}`}
                    x={x + 4}
                    y={258 + j * 18}
                    width="14"
                    height="2.5"
                    rx="1"
                    fill="rgba(255,255,255,0.85)"
                    opacity={(j + i) % 3 === 0 ? "0.95" : "0.45"}
                  >
                    <animate
                      attributeName="opacity"
                      values="0.25;0.95;0.25"
                      dur={`${2 + ((i + j) % 5) * 0.6}s`}
                      begin={`${((i * 0.18 + j * 0.27) % 3).toFixed(2)}s`}
                      repeatCount="indefinite"
                    />
                  </rect>
                ))}
              </g>
            );
          })}
          {/* Floor reflection */}
          <rect x="80" y="370" width="640" height="10" fill="url(#dc-floor)" />
        </g>

        {/* 03 COOLING: pipes with flowing dots */}
        <g>
          {[
            { y: 408, dur: "5s" },
            { y: 428, dur: "6.5s" },
            { y: 448, dur: "5.6s" },
          ].map((p, i) => (
            <g key={`pipe-${i}`}>
              <line
                x1="100"
                y1={p.y}
                x2="700"
                y2={p.y}
                stroke="rgba(15,15,15,0.18)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="100"
                y1={p.y}
                x2="700"
                y2={p.y}
                stroke="url(#dc-pipe)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="14 26"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-160"
                  dur={p.dur}
                  repeatCount="indefinite"
                />
              </line>
              {/* end caps */}
              <circle cx="100" cy={p.y} r="3.5" fill="rgba(15,15,15,0.4)" />
              <circle cx="700" cy={p.y} r="3.5" fill="rgba(15,15,15,0.4)" />
            </g>
          ))}
        </g>

        {/* 04 POWER: substation lines + arcs */}
        <g>
          <line
            x1="100"
            y1="510"
            x2="700"
            y2="510"
            stroke="url(#dc-power)"
            strokeWidth="1.5"
          />
          {Array.from({ length: 7 }).map((_, i) => {
            const x = 130 + i * 90;
            return (
              <g key={`p-${i}`}>
                <line
                  x1={x}
                  y1={500}
                  x2={x}
                  y2={520}
                  stroke="rgba(15,15,15,0.55)"
                  strokeWidth="1.25"
                />
                <circle cx={x} cy={500} r="2.5" fill="#0a0a0a" />
                <circle cx={x} cy={520} r="2" fill="rgba(15,15,15,0.55)" />
                {/* spark */}
                <circle cx={x} cy="510" r="2" fill="rgba(15,15,15,0.85)">
                  <animate
                    attributeName="opacity"
                    values="0;1;0"
                    dur="1.6s"
                    begin={`${(i * 0.35).toFixed(2)}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="r"
                    values="1;4;1"
                    dur="1.6s"
                    begin={`${(i * 0.35).toFixed(2)}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}
        </g>

        {/* Sky beam - subtle vertical light over the building */}
        <rect
          x="380"
          y="60"
          width="40"
          height="60"
          fill="rgba(15,15,15,0.06)"
        />

        {/* Ground line */}
        <line
          x1="40"
          y1="580"
          x2="760"
          y2="580"
          stroke="rgba(15,15,15,0.35)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>
    </div>
  );
}

import { cn } from "@/lib/utils";

interface SparklineProps {
  className?: string;
  /** Series of numeric values used to draw the line. Higher = up. */
  values: number[];
  /** Total chart width in viewBox units. */
  width?: number;
  /** Total chart height in viewBox units. */
  height?: number;
  /** Padding around the curve in viewBox units. */
  padding?: number;
  /** Stroke color. Defaults to ink. */
  stroke?: string;
  /** Optional dotted target line shown across the chart. */
  targetRatio?: number;
  /** Caption rendered below the line. */
  caption?: string;
}

export function Sparkline({
  className,
  values,
  width = 320,
  height = 120,
  padding = 14,
  stroke = "#0a0a0a",
  targetRatio,
  caption,
}: SparklineProps) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const innerW = width - padding * 2;
  const innerH = height - padding * 2;

  const pts = values.map((v, i) => {
    const x = padding + (i / (values.length - 1)) * innerW;
    const y = padding + (1 - (v - min) / span) * innerH;
    return [x, y] as const;
  });

  const linePath = pts
    .map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`))
    .join(" ");
  const fillPath = `${linePath} L ${pts[pts.length - 1][0]} ${height - padding} L ${pts[0][0]} ${height - padding} Z`;

  const targetY =
    typeof targetRatio === "number"
      ? padding + (1 - targetRatio) * innerH
      : null;

  return (
    <div className={cn("relative w-full", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
        <defs>
          <linearGradient id="sl-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.2" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* baseline grid */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="rgba(15,15,15,0.1)"
          strokeWidth="1"
        />

        {targetY !== null && (
          <line
            x1={padding}
            y1={targetY}
            x2={width - padding}
            y2={targetY}
            stroke="rgba(15,15,15,0.25)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        )}

        <path d={fillPath} fill="url(#sl-fill)" />
        <path
          d={linePath}
          fill="none"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Endpoints */}
        <circle
          cx={pts[0][0]}
          cy={pts[0][1]}
          r="3"
          fill="white"
          stroke={stroke}
          strokeWidth="1.5"
        />
        <circle
          cx={pts[pts.length - 1][0]}
          cy={pts[pts.length - 1][1]}
          r="4"
          fill={stroke}
        />
        <circle
          cx={pts[pts.length - 1][0]}
          cy={pts[pts.length - 1][1]}
          r="6"
          fill="none"
          stroke={stroke}
          strokeOpacity="0.35"
        >
          <animate
            attributeName="r"
            values="4;14;4"
            dur="2.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-opacity"
            values="0.45;0;0.45"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      {caption && (
        <div className="mt-3 text-xs uppercase tracking-[0.22em] text-ink/45">
          {caption}
        </div>
      )}
    </div>
  );
}

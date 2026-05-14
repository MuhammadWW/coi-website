import { cn } from "@/lib/utils";

interface CodeBlockProps {
  className?: string;
  /** Filename shown in the title bar. */
  filename?: string;
  /** Language hint shown on the right of the title bar. */
  language?: string;
  /** Pre-tokenized lines. Each token has text + optional `kind`. */
  lines: Array<Array<{ text: string; kind?: TokenKind }>>;
}

type TokenKind =
  | "kw" // keyword (const, let, function)
  | "fn" // function name
  | "str" // string literal
  | "num" // number
  | "com" // comment
  | "type" // type
  | "punct" // punctuation
  | "id" // identifier
  | "op"; // operator

const TOKEN_CLASS: Record<TokenKind, string> = {
  kw: "text-zinc-500 italic",
  fn: "text-ink font-semibold",
  str: "text-zinc-700",
  num: "text-zinc-700",
  com: "text-ink/35 italic",
  type: "text-zinc-600",
  punct: "text-ink/45",
  id: "text-ink/85",
  op: "text-ink/55",
};

export function CodeBlock({
  className,
  filename = "azure.ts",
  language = "TypeScript",
  lines,
}: CodeBlockProps) {
  return (
    <div
      className={cn(
        "glass-strong relative overflow-hidden rounded-2xl border border-ink/10 shadow-[0_24px_60px_-32px_rgba(15,15,15,0.45)]",
        className,
      )}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-ink/[0.06] bg-white/40 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-ink/20" />
          <span className="size-3 rounded-full bg-ink/20" />
          <span className="size-3 rounded-full bg-ink/20" />
        </div>
        <div className="font-mono text-xs text-ink/55">{filename}</div>
        <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink/35">
          {language}
        </div>
      </div>

      {/* Body */}
      <pre className="relative grid grid-cols-[auto_1fr] gap-x-4 overflow-x-auto px-4 py-5 font-mono text-[13px] leading-[1.7]">
        {/* gutter */}
        <div className="select-none text-right text-ink/25">
          {lines.map((_, i) => (
            <div key={i}>{String(i + 1).padStart(2, "0")}</div>
          ))}
        </div>

        {/* code */}
        <code className="text-ink/85">
          {lines.map((tokens, i) => (
            <div key={i}>
              {tokens.length === 0 ? (
                <span>&nbsp;</span>
              ) : (
                tokens.map((t, j) => (
                  <span
                    key={j}
                    className={t.kind ? TOKEN_CLASS[t.kind] : undefined}
                  >
                    {t.text}
                  </span>
                ))
              )}
            </div>
          ))}
        </code>
      </pre>

      {/* Subtle blinking caret on the last line */}
      <span
        aria-hidden
        className="absolute bottom-[22px] right-6 inline-block h-[14px] w-[7px] animate-pulse-slow bg-ink/35"
      />
    </div>
  );
}

import type { CSSProperties } from "react";

/** The Crossing X: two bars, black (or custom) under yellow. Decorative only. */
export function XMark({ size = 400, thick = 80, top = "yellow", style }: { size?: number; thick?: number; top?: "yellow" | "white"; style?: CSSProperties }) {
  return (
    <div className="xmark" aria-hidden="true" style={{ width: size, height: size, ...style }}>
      <span style={{ height: thick }} className="xmark-a" />
      <span style={{ height: thick, background: top === "yellow" ? "var(--yellow)" : "#fff" }} className="xmark-b" />
    </div>
  );
}

export function Sun({ size = 360, style, className = "" }: { size?: number; style?: CSSProperties; className?: string }) {
  return <div className={"sun " + className} aria-hidden="true" style={{ width: size, height: size, ...style }} />;
}

export function Halftone({ style }: { style?: CSSProperties }) {
  return <div className="halftone" aria-hidden="true" style={style} />;
}

/** Placeholder portrait: reads as intentional, labelled as a placeholder. */
export function Portrait({ label, tone = "light", className = "", style }: { label: string; tone?: "light" | "dark"; className?: string; style?: CSSProperties }) {
  return (
    <div className={`portrait portrait-${tone} ${className}`} style={style} role="img" aria-label={`Placeholder: ${label}`}>
      <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <circle cx="100" cy="92" r="40" />
        <path d="M24 240c0-52 34-88 76-88s76 36 76 88z" />
      </svg>
      <span className="portrait-label">{label}</span>
    </div>
  );
}

export function Ticker({ items, tone = "dark" }: { items: string[]; tone?: "dark" | "yellow" }) {
  const row = (k: string) => items.flatMap((t, i) => [<span key={k + "t" + i}>{t}</span>, <span key={k + "d" + i}>···</span>]);
  return (
    <div className={`ticker ticker-${tone}`} role="marquee" aria-label={items.join(". ")}>
      <div className="ticker-track" aria-hidden="true">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}

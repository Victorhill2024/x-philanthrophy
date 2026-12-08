import type { Shape } from "@/lib/pieces";

const SHAPES: Record<Shape, string> = {
  shirt: "M52 66L80 60L108 66L150 94L136 134L118 124V286H42V124L24 134L10 94Z",
  tee: "M50 66L80 74L110 66L148 88L134 120L116 112V272H44V112L26 120L12 88Z",
  dress: "M60 64L80 72L100 64L106 124L142 292H18L54 124Z",
  blazer: "M48 64L80 60L112 64L150 96L146 262H122V286H38V262H14L10 96Z",
  trousers: "M40 70H120L128 292H94L80 146L66 292H32Z",
  agbada: "M56 64L80 70L104 64L156 110L150 290H10L4 110Z",
};

const DETAIL: Partial<Record<Shape, React.ReactNode>> = {
  shirt: <path d="M80 62V286" stroke="rgba(0,0,0,.25)" strokeWidth="2" />,
  blazer: <path d="M62 64L80 150L98 64" fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="3" />,
  agbada: <path d="M70 70L80 120L90 70" fill="none" stroke="rgba(0,0,0,.3)" strokeWidth="3" />,
};

export function Garment({ shape, color, width = 160, hanger = "#9A9A9A" }: { shape: Shape; color: string; width?: number; hanger?: string }) {
  return (
    <svg width={width} height={Math.round((width * 300) / 160)} viewBox="0 0 160 300" aria-hidden="true" className="garment">
      <path d="M80 6c8 0 12 6 12 11s-4 9-12 12v8" fill="none" stroke={hanger} strokeWidth="4" />
      <path d="M80 38L16 72h128z" fill="none" stroke={hanger} strokeWidth="4" />
      <path d={SHAPES[shape]} fill={color} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
      {DETAIL[shape]}
    </svg>
  );
}

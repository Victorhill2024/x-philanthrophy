import type { CSSProperties } from "react";
/** Stagger index for the .rise entrance animation. */
export const d = (i: number) => ({ ["--i"]: i }) as CSSProperties;

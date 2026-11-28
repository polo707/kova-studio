import type { CSSProperties } from "react";

/** Escalona animaciones de entrada: style={delay(2)} → 2 × 80 ms. */
export function delay(step: number, unit = 80): CSSProperties {
  return { ["--d" as string]: `${Math.round(step * unit)}ms` };
}

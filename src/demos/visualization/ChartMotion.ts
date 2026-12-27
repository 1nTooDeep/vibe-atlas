import { useReducedMotion } from "motion/react";

/** One short transition for chart geometry; no entry animation or perpetual motion. */
export function useChartMotion() {
  const reduced = !!useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.22, ease: "easeOut" as const };
  return { reduced, transition };
}

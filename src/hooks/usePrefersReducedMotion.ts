import { useMemo } from "react";

/** Single source for the OS reduced-motion preference (3D scenes + CSS handle the rest). */
export function usePrefersReducedMotion(): boolean {
  return useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
}

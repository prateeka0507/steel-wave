import { useReducedMotion } from "framer-motion";

import { useIsMobile } from "@/hooks/use-mobile";

/** Tuned transitions for phones + honors prefers-reduced-motion. */
export function useMotionProfile() {
  const reduceMotion = !!useReducedMotion();
  const isMobile = useIsMobile();

  return {
    reduceMotion,
    isMobile,
    /** Earlier trigger on narrow viewports */
    viewport: {
      once: true as const,
      margin: reduceMotion ? ("0px" as const) : isMobile ? ("0px 0px -8% 0px" as const) : ("-60px" as const),
      amount: isMobile ? (0.2 as const) : (0.25 as const),
    },
    staggerChildren: reduceMotion ? 0 : isMobile ? 0.065 : 0.105,
    delayChildren: reduceMotion ? 0 : isMobile ? 0.04 : 0.06,
    /** Snappier springs on touch devices */
    spring: reduceMotion
      ? ({ type: "tween", duration: 0.25, ease: "easeOut" } as const)
      : ({
          type: "spring",
          stiffness: isMobile ? 460 : 400,
          damping: isMobile ? 32 : 28,
          mass: isMobile ? 0.72 : 0.85,
        } as const),
    tap: reduceMotion ? undefined : ({ scale: 0.97 } as const),
    tapSoft: reduceMotion ? undefined : ({ scale: 0.99 } as const),
    hoverLift: reduceMotion ? undefined : isMobile ? undefined : ({ y: -6 } as const),
  };
}

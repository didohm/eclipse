"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { scrollSpring } from "@/lib/motion-variants";

type ScrollTimelineProps = {
  children: ReactNode;
  className?: string;
  spineClassName?: string;
  progressClassName?: string;
};

/**
 * Wraps a vertical timeline and drives its spine progress line directly from
 * viewport scroll progress (`scaleY` from 0 → 1, GPU-only transform).
 */
export function ScrollTimeline({
  children,
  className,
  spineClassName = "about-timeline__spine",
  progressClassName = "about-timeline__spine-progress",
}: ScrollTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 72%", "end 62%"],
  });
  const scaleY = useSpring(scrollYProgress, scrollSpring);

  return (
    <div ref={ref} className={className}>
      <div className={spineClassName} aria-hidden="true">
        <motion.span
          className={progressClassName}
          style={{
            scaleY: reduced ? 1 : scaleY,
            transformOrigin: "50% 0%",
          }}
        />
      </div>
      {children}
    </div>
  );
}

"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { scrollSpring } from "@/lib/motion-variants";

type ScrollScaleProps = {
  children: ReactNode;
  className?: string;
  /** Starting scale when entering viewport -> resting scale near exit. */
  fromScale?: number;
  toScale?: number;
  /** Subtle parallax drift in px across viewport transit. */
  drift?: number;
};

/**
 * Editorial photography motion frame: combines subtle scroll-linked scale
 * decompression with gentle vertical parallax, all GPU-composited.
 */
export function ScrollScale({
  children,
  className,
  fromScale = 1.12,
  toScale = 1,
  drift = 28,
}: ScrollScaleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, scrollSpring);
  const scale = useTransform(smooth, [0, 0.65, 1], [fromScale, toScale, toScale]);
  const y = useTransform(smooth, [0, 1], [drift, -drift]);

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={className} style={{ scale, y, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}

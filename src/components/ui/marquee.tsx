"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

interface MarqueeProps {
  className?: string;
  style?: CSSProperties;
  pauseOnHover?: boolean;
  paused?: boolean;
  reverse?: boolean;
  repeat?: number;
  children: ReactNode;
}

/**
 * Infinite horizontal marquee. Duplicates children `repeat` times
 * and translates -100% - gap on a seamless GPU-composited loop.
 * Pauses automatically on hover, keyboard focus-within, manual pause,
 * or prefers-reduced-motion.
 */
export function Marquee({
  className,
  style,
  pauseOnHover = false,
  paused = false,
  reverse = false,
  repeat = 2,
  children,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group marquee flex overflow-hidden [--gap:1.25rem] [--duration:42s]",
        pauseOnHover && "marquee--pausable",
        paused && "marquee--paused",
        className,
      )}
      style={style}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "flex w-max shrink-0 items-stretch gap-[var(--gap)] pr-[var(--gap)]",
            "animate-marquee",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

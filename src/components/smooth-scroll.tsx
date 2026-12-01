"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export type ScrollTargetEventDetail = {
  target: number | string | HTMLElement;
  offset?: number;
};

/** Dispatches a Lenis-aware smooth scroll request (falls back to native scroll). */
export function requestSmoothScroll(target: number | string | HTMLElement, offset = 0) {
  if (typeof window === "undefined") return;
  const event = new CustomEvent<ScrollTargetEventDetail>("eclipse:scroll-to", {
    detail: { target, offset },
    cancelable: true,
  });
  const handled = !window.dispatchEvent(event);
  if (!handled) {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let frame = 0;
    let running = true;

    const raf = (time: number) => {
      if (!running) return;
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(raf);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const onScrollTo = (event: Event) => {
      const custom = event as CustomEvent<ScrollTargetEventDetail>;
      if (!custom.detail) return;
      custom.preventDefault();
      lenis.scrollTo(custom.detail.target, {
        offset: custom.detail.offset ?? 0,
        duration: 1.1,
      });
    };

    frame = requestAnimationFrame(raf);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("eclipse:scroll-to", onScrollTo);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("eclipse:scroll-to", onScrollTo);
      lenis.destroy();
    };
  }, []);

  return null;
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Marquee } from "@/components/ui/marquee";
import { DURATION, EASE, VIEWPORT } from "@/lib/motion";
import type { Leader } from "@/lib/types";

export function ClubLeaders({ leaders }: { leaders: Leader[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const handleTrackScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  return (
    <section className="leaders-band relative w-full overflow-hidden" aria-labelledby="leaders-heading">
      <div className="page-shell">
        <SectionHeading
          eyebrow="The people behind the circle"
          title={
            <span id="leaders-heading">
              Club <em>leaders.</em>
            </span>
          }
          copy="Meet the ESGEN students organizing workshops, research sprints, and community initiatives across campus."
          action={
            leaders.length > 0 ? (
              <div className="hidden items-center gap-3 sm:flex">
                <span className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-soft)] uppercase tabular-nums">
                  {String(leaders.length).padStart(2, "0")} members
                </span>
                {!reduced && (
                  <button
                    type="button"
                    onClick={() => setPaused((value) => !value)}
                    aria-pressed={paused}
                    aria-label={paused ? "Resume leaders marquee" : "Pause leaders marquee"}
                    className="leaders-toggle"
                  >
                    {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
                    <span>{paused ? "Play" : "Pause"}</span>
                  </button>
                )}
              </div>
            ) : undefined
          }
        />
      </div>

      {leaders.length ? (
        <>
          {/* Mobile: native touch snap carousel with GPU scaleX progress bar */}
          <div className="relative w-full sm:hidden">
            <div
              ref={trackRef}
              data-lenis-prevent
              onScroll={handleTrackScroll}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pt-1 pb-3 [touch-action:pan-x_pan-y] [-webkit-overflow-scrolling:touch]"
            >
              {leaders.map((leader, index) => (
                <LeaderCard key={leader.id} leader={leader} index={index} snap />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 px-4">
              <span
                aria-hidden="true"
                className="font-mono text-[10px] tracking-[0.11em] text-[var(--ink-soft)] uppercase"
              >
                Swipe
              </span>
              <div
                className="h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--line)]"
                role="progressbar"
                aria-label="Leaders carousel progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
              >
                <div
                  className="h-full w-full origin-left rounded-full bg-[var(--ink)] transition-transform duration-150 ease-out"
                  style={{ transform: `scaleX(${Math.max(0.12, progress)})` }}
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.11em] text-[var(--ink-soft)] tabular-nums">
                {String(leaders.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Desktop / tablet: edge-masked editorial marquee */}
          <motion.div
            className="relative hidden w-full sm:block"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: DURATION.slow, ease: EASE.out }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-10 h-full w-16 bg-gradient-to-r from-[var(--paper)] to-transparent lg:w-32"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 z-10 h-full w-16 bg-gradient-to-l from-[var(--paper)] to-transparent lg:w-32"
            />

            <Marquee
              className="py-2 [--duration:46s] [--gap:1.25rem] lg:[--gap:1.5rem]"
              pauseOnHover
              paused={paused}
            >
              {leaders.map((leader, index) => (
                <LeaderCard key={leader.id} leader={leader} index={index} />
              ))}
            </Marquee>
          </motion.div>
        </>
      ) : (
        <div className="page-shell">
          <div className="content-empty">
            <p className="eyebrow">Team in preparation</p>
            <h3>New ECLIPSE leaders will appear here.</h3>
            <p>The lineup will be published as the club confirms each role.</p>
          </div>
        </div>
      )}
    </section>
  );
}

function LeaderCard({
  leader,
  index,
  snap = false,
}: {
  leader: Leader;
  index: number;
  snap?: boolean;
}) {
  return (
    <article
      className={`leader-editorial-card group ${
        snap ? "w-[78vw] max-w-[296px] snap-center" : "w-[292px] lg:w-[318px]"
      }`}
    >
      <div className="leader-editorial-card__media">
        {/* Plain <img>: leader portraits come from the admin panel (any host). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={leader.name}
          loading="lazy"
          draggable={false}
          src={leader.photoUrl}
          className="leader-editorial-card__img"
        />
        <span className="leader-editorial-card__index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="leader-editorial-card__scrim" aria-hidden="true" />
      </div>

      <div className="leader-editorial-card__plate">
        <div className="min-w-0">
          <h3 className="leader-editorial-card__name">{leader.name}</h3>
          <p className="leader-editorial-card__role">{leader.position}</p>
        </div>

        {leader.linkedinUrl && (
          <a
            href={leader.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${leader.name} on LinkedIn`}
            className="leader-editorial-card__link"
          >
            <LinkedInIcon />
          </a>
        )}
      </div>
    </article>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 20.727 0 L 3.273 0 C 1.465 0 0 1.465 0 3.273 L 0 20.727 C 0 22.535 1.465 24 3.273 24 L 20.727 24 C 22.535 24 24 22.535 24 20.727 L 24 3.273 C 24 1.465 22.535 0 20.727 0 Z"
        className="fill-[#0077B5]"
      />
      <path
        d="M 8.646 6.545 C 8.646 6.95 8.526 7.345 8.301 7.682 C 8.076 8.018 7.757 8.28 7.383 8.435 C 7.009 8.59 6.598 8.631 6.201 8.552 C 5.804 8.473 5.44 8.278 5.154 7.992 C 4.868 7.706 4.673 7.341 4.594 6.944 C 4.515 6.548 4.556 6.136 4.71 5.763 C 4.865 5.389 5.127 5.069 5.464 4.845 C 5.8 4.62 6.196 4.5 6.6 4.5 C 7.143 4.5 7.663 4.715 8.046 5.099 C 8.43 5.483 8.646 6.003 8.646 6.545 Z M 8.182 9.955 L 8.182 18.991 C 8.182 19.058 8.17 19.124 8.144 19.186 C 8.119 19.247 8.082 19.304 8.035 19.351 C 7.988 19.398 7.932 19.436 7.87 19.461 C 7.809 19.487 7.743 19.5 7.676 19.5 L 5.52 19.5 C 5.453 19.5 5.387 19.487 5.326 19.462 C 5.264 19.436 5.208 19.399 5.161 19.352 C 5.114 19.305 5.077 19.249 5.051 19.187 C 5.026 19.125 5.013 19.059 5.013 18.993 L 5.013 9.955 C 5.013 9.82 5.066 9.691 5.161 9.596 C 5.257 9.501 5.386 9.447 5.52 9.447 L 7.676 9.447 C 7.81 9.448 7.939 9.501 8.034 9.596 C 8.129 9.691 8.182 9.82 8.182 9.955 Z M 19.451 14.659 L 19.451 19.034 C 19.451 19.095 19.439 19.156 19.416 19.212 C 19.392 19.269 19.358 19.32 19.315 19.364 C 19.271 19.407 19.22 19.441 19.163 19.465 C 19.107 19.488 19.046 19.5 18.985 19.5 L 16.666 19.5 C 16.605 19.5 16.544 19.488 16.488 19.465 C 16.431 19.441 16.38 19.407 16.336 19.364 C 16.293 19.32 16.259 19.269 16.235 19.212 C 16.212 19.156 16.2 19.095 16.2 19.034 L 16.2 14.794 C 16.2 14.161 16.386 12.023 14.546 12.023 C 13.121 12.023 12.831 13.486 12.773 14.144 L 12.773 19.034 C 12.773 19.156 12.725 19.274 12.639 19.361 C 12.553 19.448 12.436 19.498 12.314 19.5 L 10.075 19.5 C 10.013 19.5 9.953 19.488 9.896 19.464 C 9.84 19.441 9.789 19.407 9.745 19.363 C 9.702 19.32 9.668 19.269 9.645 19.212 C 9.621 19.155 9.61 19.095 9.61 19.034 L 9.61 9.915 C 9.61 9.854 9.621 9.793 9.645 9.737 C 9.668 9.68 9.702 9.629 9.745 9.585 C 9.789 9.542 9.84 9.508 9.896 9.484 C 9.953 9.461 10.013 9.449 10.075 9.449 L 12.314 9.449 C 12.437 9.449 12.556 9.498 12.643 9.585 C 12.731 9.673 12.78 9.791 12.78 9.915 L 12.78 10.703 C 13.309 9.91 14.093 9.297 15.766 9.297 C 19.473 9.297 19.451 12.758 19.451 14.659 Z"
        className="fill-white"
      />
    </svg>
  );
}

export default ClubLeaders;

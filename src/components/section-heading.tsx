"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { DURATION, EASE, VIEWPORT, delayed, transitions } from "@/lib/motion";

export function SectionHeading({
  eyebrow,
  title,
  copy,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  action?: ReactNode;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className="section-heading">
        <div>
          <p className="eyebrow section-heading__eyebrow">
            <span aria-hidden="true" />
            {eyebrow}
          </p>
          <h2>{title}</h2>
        </div>
        {(copy || action) && (
          <div className="section-heading__side">
            {copy && <p>{copy}</p>}
            {action}
          </div>
        )}
      </div>
    );
  }

  return (
    <motion.div
      className="section-heading"
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      <div>
        <motion.p
          className="eyebrow section-heading__eyebrow"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: transitions.base },
          }}
        >
          <motion.span
            aria-hidden="true"
            variants={{
              hidden: { scaleX: 0 },
              visible: {
                scaleX: 1,
                transition: { duration: DURATION.slow, ease: EASE.out },
              },
            }}
            style={{ transformOrigin: "0% 50%" }}
          />
          {eyebrow}
        </motion.p>

        <div className="overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.h2
            variants={{
              hidden: { y: "105%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: { duration: DURATION.slower, delay: 0.06, ease: EASE.out },
              },
            }}
          >
            {title}
          </motion.h2>
        </div>
      </div>

      {(copy || action) && (
        <motion.div
          className="section-heading__side"
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: {
              opacity: 1,
              y: 0,
              transition: delayed(transitions.reveal, 0.14),
            },
          }}
        >
          {copy && <p>{copy}</p>}
          {action}
        </motion.div>
      )}
    </motion.div>
  );
}

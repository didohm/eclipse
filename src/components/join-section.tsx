"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { TextReveal } from "@/components/motion/text-reveal";
import { DURATION, EASE, VIEWPORT, delayed, transitions } from "@/lib/motion";
import { scrollSpring } from "@/lib/motion-variants";

/**
 * Join CTA — architectural editorial band with scroll-driven scale arrival,
 * orbital hairline parallax, masked display headline, and a magnetic CTA pill.
 */
export function JoinSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, scrollSpring);
  const cardScale = useTransform(smooth, [0, 0.35, 1], [0.96, 1, 1]);
  const arcRotate = useTransform(smooth, [0, 1], [-18, 26]);
  const arcY = useTransform(smooth, [0, 1], [32, -32]);

  return (
    <section ref={sectionRef} className="join-section page-shell" aria-labelledby="join-heading">
      <motion.div
        className="join-section__inner"
        style={reduced ? undefined : { scale: cardScale }}
      >
        {/* Architectural background: fine grid + single scroll-driven orbital arc */}
        <div className="join-section__bg" aria-hidden="true">
          <span className="join-section__grid" />
          <motion.span
            className="join-section__arc"
            style={reduced ? undefined : { rotate: arcRotate, y: arcY }}
          />
        </div>

        <div className="join-section__content">
          <motion.p
            className="eyebrow"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={transitions.base}
          >
            Become part of it
          </motion.p>

          <TextReveal
            as="h2"
            delay={0.08}
            stagger={0.1}
            lineClassName="join-section__line"
            lines={[
              <span key="l1" id="join-heading">
                Bring your questions
              </span>,
              <span key="l2">
                into the <em>circle.</em>
              </span>,
            ]}
          />

          <motion.p
            className="join-section__copy"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={delayed({ duration: DURATION.slow, ease: EASE.out }, 0.2)}
          >
            Workshops, research sprints, editorial notes — and a community at ESGEN that makes room
            for your inquiry.
          </motion.p>
        </div>

        <motion.div
          className="join-section__action"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={delayed({ duration: DURATION.slow, ease: EASE.out }, 0.28)}
        >
          <Magnetic strength={9}>
            <Link
              href="/contact"
              className="join-section__cta-link group"
              aria-label="Contact ECLIPSE — Join us"
            >
              <span>Join us</span>
              <span className="join-section__cta-icon" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}

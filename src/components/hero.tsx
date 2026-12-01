"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { TextReveal } from "@/components/motion/text-reveal";
import { requestSmoothScroll } from "@/components/smooth-scroll";
import { DURATION, EASE, delayed, transitions } from "@/lib/motion";
import { fadeUpSmall, heroMark, scrollSpring } from "@/lib/motion-variants";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [showVideo, setShowVideo] = useState(false);

  // Scroll-linked parallax choreography as the hero leaves the viewport.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, scrollSpring);
  const introY = useTransform(smoothProgress, [0, 1], [0, -44]);
  const introOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.35]);
  const markY = useTransform(smoothProgress, [0, 1], [0, 56]);
  const markScale = useTransform(smoothProgress, [0, 1], [1, 0.93]);
  const ringRotate = useTransform(smoothProgress, [0, 1], [-20, 18]);

  // The hero video is decorative. Defer fetching it until the browser is
  // idle so it never competes with the LCP image and first input.
  useEffect(() => {
    if (reduced) return;
    const trigger = () => setShowVideo(true);
    if ("requestIdleCallback" in window) {
      const handle = window.requestIdleCallback(trigger, { timeout: 2200 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = setTimeout(trigger, 900);
    return () => clearTimeout(handle);
  }, [reduced]);

  const enter = (delay: number) =>
    reduced
      ? {}
      : {
          variants: fadeUpSmall,
          initial: "hidden" as const,
          animate: "visible" as const,
          transition: delayed(transitions.reveal, delay),
        };

  return (
    <section ref={sectionRef} className="hero">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__orb hero__orb--teal" aria-hidden="true" />

      <div className="hero__content page-shell">
        <motion.div
          className="hero__intro"
          style={reduced ? undefined : { y: introY, opacity: introOpacity }}
        >
          <motion.p className="eyebrow hero__eyebrow" {...enter(0.02)}>
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: DURATION.slow, ease: EASE.out }}
              style={{ transformOrigin: "0% 50%" }}
            />
            ESGEN STUDENT CLUB · EST. 2025
          </motion.p>

          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            stagger={0.12}
            lineClassName="hero__line"
            lines={[
              "Welcome",
              <span key="accent" className="hero__line--accent">
                to ECLIPSE.
              </span>,
            ]}
          />

          <motion.div className="hero__copy-wrap" {...enter(0.28)}>
            <p className="hero__copy">
              A living circle for students who turn questions into research, ideas into workshops,
              and curiosity into collective momentum.
            </p>
          </motion.div>

          <motion.div className="hero__actions-wrap" {...enter(0.38)}>
            <div className="hero__actions">
              <Magnetic strength={7}>
                <Link className="button button--navy group" href="/about">
                  <span>Discover ECLIPSE</span>
                  <span className="hero__btn-icon" aria-hidden="true">
                    <ArrowDownRight size={17} />
                  </span>
                </Link>
              </Magnetic>
              <Link className="text-link group" href="/events">
                <span>Explore our events</span>
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__mark"
          variants={reduced ? undefined : heroMark}
          initial={reduced ? undefined : "hidden"}
          animate={reduced ? undefined : "visible"}
          style={reduced ? undefined : { y: markY, scale: markScale }}
        >
          <motion.div
            className="hero__mark-ring"
            aria-hidden="true"
            style={reduced ? undefined : { rotate: ringRotate }}
          />
          <div className="hero__mark-stage">
            <Image
              src="/eclipse-logo.png"
              alt=""
              width={240}
              height={240}
              priority
              aria-hidden="true"
              className="hero__mark-fallback"
            />
            <video
              className={`hero__mark-video ${showVideo ? "is-ready" : ""}`}
              src={
                showVideo
                  ? "https://res.cloudinary.com/drzwqhmsd/video/upload/v1791989382/w4qy2jhfxa9ssxbl9ts6.mp4"
                  : undefined
              }
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              disableRemotePlayback
              controls={false}
              preload="none"
              aria-label="Welcome to ECLIPSE club video"
            />
          </div>
          <span className="hero__mark-label">
            SCIENTIFIC
            <br />
            DIGITAL
            <br />
            COLLECTIVE
          </span>
        </motion.div>
      </div>

      <div className="hero__meta page-shell">
        <motion.p {...enter(0.46)}>Shaping a more curious digital economy.</motion.p>
        <motion.button
          type="button"
          className="hero__scroll"
          onClick={() => requestSmoothScroll("#showcase", -80)}
          {...enter(0.54)}
        >
          <span>Scroll to explore</span>
          <motion.span
            className="hero__scroll-icon"
            aria-hidden="true"
            animate={reduced ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: EASE.inOut }}
          >
            <ArrowDown size={14} strokeWidth={2} />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}

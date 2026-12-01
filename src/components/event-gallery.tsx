"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EmptyMedia } from "@/components/empty-media";
import { DURATION, EASE, SPRING } from "@/lib/motion";

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 36 : -36,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: DURATION.base, ease: EASE.out },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -36 : 36,
    scale: 0.985,
    transition: { duration: DURATION.fast, ease: EASE.in },
  }),
};

export function EventGallery({ title, images }: { title: string; images: string[] }) {
  const [[active, direction], setSlide] = useState<[number, number]>([0, 1]);
  const reduced = useReducedMotion();

  const step = useCallback(
    (delta: number) => {
      if (images.length <= 1) return;
      setSlide(([current]) => [(current + delta + images.length) % images.length, delta]);
    },
    [images.length],
  );

  const select = (target: number) => {
    if (target === active) return;
    setSlide([target, target > active ? 1 : -1]);
  };

  useEffect(() => {
    if (images.length <= 1) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [images.length, step]);

  if (!images.length) return <EmptyMedia label="Event gallery" className="event-gallery__empty" />;

  return (
    <section className="event-gallery" aria-label={`${title} gallery`}>
      <div className="event-gallery__main">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={images[active]}
            custom={direction}
            className="event-gallery__image"
            variants={reduced ? undefined : slideVariants}
            initial={reduced ? false : "enter"}
            animate="center"
            exit={reduced ? undefined : "exit"}
          >
            <Image
              src={images[active]}
              alt={`${title}, image ${active + 1}`}
              fill
              sizes="(max-width: 900px) 100vw, 80vw"
              priority
              style={{ objectFit: "contain" }}
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="gallery-control gallery-control--previous"
              onClick={() => step(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="gallery-control gallery-control--next"
              onClick={() => step(1)}
              aria-label="Next image"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <p className="gallery-count tabular-nums" aria-live="polite">
              {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </p>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="event-gallery__thumbs" role="tablist" aria-label="Gallery thumbnails">
          {images.map((image, index) => {
            const isActive = index === active;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={image}
                className={isActive ? "is-active" : ""}
                onClick={() => select(index)}
                aria-label={`Show image ${index + 1}`}
              >
                <Image src={image} alt="" fill sizes="110px" />
                {isActive && (
                  <motion.span
                    layoutId="event-gallery-thumb-ring"
                    className="pointer-events-none absolute inset-0 rounded-[11px] ring-2 ring-[var(--coral)] ring-inset"
                    transition={SPRING.snappy}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

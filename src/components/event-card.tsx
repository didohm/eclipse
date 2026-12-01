"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DURATION, EASE, STAGGER, VIEWPORT } from "@/lib/motion";
import { formatDate } from "@/lib/utils";
import type { ClubEvent } from "@/lib/types";
import { EmptyMedia } from "@/components/empty-media";

const MONTHS = ["", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export function EventCard({
  event,
  index = 0,
  standalone = false,
}: {
  event: ClubEvent;
  index?: number;
  /** Set true only when not already wrapped inside a `<Stagger><StaggerItem>` cascade. */
  standalone?: boolean;
}) {
  const reduced = useReducedMotion();
  const image = event.primaryImage || event.images[0];
  const parts = event.date.split("-");
  const day = parts[2]?.replace(/^0/, "") ?? "";
  const month = MONTHS[Number(parts[1])] ?? "";
  const year = parts[0] ?? "";
  const hasDate = Boolean(day && month && year);

  const revealProps =
    standalone && !reduced
      ? {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT,
          transition: {
            duration: DURATION.slow,
            delay: Math.min(index, 5) * STAGGER.tight,
            ease: EASE.out,
          },
        }
      : {};

  return (
    <motion.article
      className="event-card"
      {...revealProps}
      whileTap={reduced ? undefined : { scale: 0.99 }}
    >
      <Link
        href={`/events/${event.slug}`}
        aria-label={`Read about ${event.title}`}
        className="group block"
      >
        <div className="relative h-[240px] overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--ink)] shadow-[0_12px_32px_rgba(8,43,64,0.08)] transition-shadow duration-500 group-hover:shadow-[0_22px_48px_rgba(8,43,64,0.14)] sm:h-[300px]">
          {image ? (
            <Image
              src={image}
              alt={event.title}
              fill
              sizes="(max-width: 700px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
          ) : (
            <EmptyMedia label="Event imagery" />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--ink)]/45 to-transparent opacity-65 transition-opacity duration-500 group-hover:opacity-90"
          />
          <span className="absolute top-3 right-3 rounded-full border border-white/40 bg-[var(--white)]/90 px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-[var(--ink)] uppercase backdrop-blur-md tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            aria-hidden="true"
            className="event-card__action-orb absolute right-3 bottom-3 grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-[var(--white)] text-[var(--ink)] shadow-lg transition-colors duration-300 group-hover:bg-[var(--coral-deep)] group-hover:text-white"
          >
            <ArrowUpRight
              size={18}
              className="col-start-1 row-start-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
            />
            <ArrowUpRight
              size={18}
              className="col-start-1 row-start-1 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
            />
          </span>
        </div>

        <div className="flex gap-4 pt-5 sm:gap-5 sm:pt-6">
          {hasDate ? (
            <div className="flex shrink-0 flex-col items-center">
              <span
                style={{ fontFamily: "var(--serif)", fontStyle: "italic" }}
                className="text-[46px] leading-[0.9] tracking-[-0.04em] text-[var(--ink)] tabular-nums transition-colors duration-300 group-hover:text-[var(--coral-deep)] sm:text-[60px]"
              >
                {day}
              </span>
              <span className="mt-2 font-mono text-[11px] tracking-[0.1em] whitespace-nowrap text-[var(--coral-deep)] uppercase">
                {month} {year}
              </span>
            </div>
          ) : (
            <span className="h-fit shrink-0 rounded-full border border-[var(--line)] bg-[var(--white)] px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] whitespace-nowrap text-[var(--ink)] uppercase">
              {formatDate(event.date)}
            </span>
          )}
          <div className="min-w-0 border-l border-[var(--line)] pl-4">
            <p className="font-mono text-[10px] tracking-[0.11em] text-[var(--ink-soft)] uppercase">
              {event.location || "ESGEN"}
            </p>
            <h3 className="mt-2 text-[21px] leading-tight tracking-tight text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--coral-deep)] sm:text-[26px]">
              {event.title}
            </h3>
            {event.shortDescription && (
              <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                {event.shortDescription}
              </p>
            )}
            <span className="text-link mt-3">
              <span>Read story</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

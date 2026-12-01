"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { SPRING, STAGGER, delayed, transitions } from "@/lib/motion";
import { clipReveal } from "@/lib/motion-variants";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (value) => {
    const nextCompact = value > 18;
    setCompact((previous) => (previous !== nextCompact ? nextCompact : previous));
  });

  // Lock body scroll and listen for Escape while the mobile drawer is open.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header ${compact ? "site-header--compact" : ""}`}>
      <motion.div
        initial={reduced ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transitions.base}
      >
        <Link className="brand" href="/" aria-label="ECLIPSE home" onClick={() => setOpen(false)}>
          <Image src="/eclipse-logo.png" alt="ECLIPSE club logo" width={64} height={64} priority />
          <span>ECLIPSE</span>
        </Link>
      </motion.div>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map((link, index) => {
          const isActive = isRouteActive(link.href);
          return (
            <motion.div
              key={link.href}
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={delayed(transitions.base, 0.06 + index * STAGGER.tight)}
            >
              <Link
                href={link.href}
                className={`nav-link ${isActive ? "nav-link--active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="nav-link__text">{link.label}</span>
                <span className="nav-link__underline" aria-hidden="true" />
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-link__active-bg"
                    aria-hidden="true"
                    transition={SPRING.snappy}
                  />
                ) : null}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={delayed(transitions.base, 0.28)}
        className="header-cta-wrap"
      >
        <Magnetic strength={6}>
          <Link className="header-cta" href="/contact">
            <span className="header-cta__label">Join us</span>
            <span className="header-cta__icon" aria-hidden="true">
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </span>
          </Link>
        </Magnetic>
      </motion.div>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <motion.span
          key={open ? "x" : "menu"}
          initial={reduced ? false : { rotate: -90, opacity: 0, scale: 0.85 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={transitions.fast}
          style={{ display: "grid", placeItems: "center" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            variants={reduced ? undefined : clipReveal}
            initial={reduced ? false : "hidden"}
            animate="visible"
            exit="exit"
          >
            <div className="mobile-nav__links">
              {links.map((link, index) => {
                const isActive = isRouteActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    className="mobile-nav__item"
                    initial={reduced ? false : { y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? undefined : { y: 10, opacity: 0 }}
                    transition={delayed(transitions.base, 0.06 + index * STAGGER.tight)}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`mobile-nav__link ${isActive ? "mobile-nav__link--active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span className="mobile-nav__index">0{index + 1}</span>
                      <span className="mobile-nav__label">{link.label}</span>
                      <ArrowUpRight className="mobile-nav__arrow" size={22} aria-hidden="true" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            <motion.div
              initial={reduced ? false : { y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={delayed(transitions.base, 0.3)}
            >
              <Link className="button button--coral mobile-nav__cta" href="/contact" onClick={() => setOpen(false)}>
                Join us <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

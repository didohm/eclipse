"use client";

import * as React from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { requestSmoothScroll } from "@/components/smooth-scroll";
import { clubSocialLinks, site } from "@/lib/site";
import { DURATION, EASE, VIEWPORT, delayed } from "@/lib/motion";

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V8.93a6.27 6.27 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.2 8.2 0 0 0 4.76 1.52V6.84a4.83 4.83 0 0 1-1-.15Z" />
    </svg>
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
};

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  external?: boolean;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: "Explore",
    links: [
      { title: "Home", href: "/" },
      { title: "About", href: "/about" },
      { title: "Events", href: "/events" },
      { title: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Resources",
    links: [
      { title: "FAQs", href: "/#faqs" },
      { title: "Join Us", href: "/contact" },
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms of Use", href: "/terms" },
    ],
  },
  {
    label: "Social",
    links: clubSocialLinks.map((link) => ({
      title: link.label,
      href: link.href,
      icon: socialIconMap[link.label],
      external: true,
    })),
  },
];

export function SiteFooter() {
  const scrollToTop = () => requestSmoothScroll(0);

  return (
    <footer
      aria-labelledby="footer-heading"
      className="site-footer border-t border-[var(--line)] bg-[var(--white)]"
    >
      <h2 id="footer-heading" className="sr-only">
        ECLIPSE site footer
      </h2>

      <div className="page-shell py-12 md:py-16">
        <div className="grid gap-10 xl:grid-cols-12 xl:gap-8">
          <FooterColumn className="space-y-4 xl:col-span-5" delay={0}>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="ECLIPSE — Higher School of Management & Digital Economy — go to homepage"
            >
              <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-[var(--paper)] ring-1 ring-[var(--line)] transition-transform duration-500 ease-out group-hover:-rotate-6">
                <Image
                  src="/eclipse-logo.png"
                  alt="ECLIPSE club logo"
                  width={44}
                  height={44}
                  className="h-11 w-11 object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-mono text-[13px] font-bold tracking-[0.1em] text-[var(--ink)]">
                  ECLIPSE
                </span>
                <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[var(--ink-soft)] uppercase">
                  ESGEN · KOLEA — EST. 2025
                </span>
              </span>
            </Link>

            <p className="max-w-[340px] text-[15px] leading-[1.65] text-[var(--ink-soft)]">
              A scientific &amp; digital student club at ESGEN — workshops, research sprints, and
              events built around curiosity.
            </p>

            <div className="pt-1">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--paper)] py-2 pr-4 pl-2 text-[13px] font-bold text-[var(--ink)] transition-colors duration-300 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--coral-deep)] text-white transition-colors duration-300 group-hover:bg-[var(--coral)]">
                  <Mail size={13} aria-hidden="true" />
                </span>
                <span className="truncate">{site.email}</span>
              </a>
            </div>
          </FooterColumn>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 xl:col-span-7">
            {footerLinks.map((section, index) => (
              <FooterColumn key={section.label} delay={0.06 + index * 0.06}>
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink-soft)] uppercase">
                  {section.label}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[15px] text-[var(--ink)]">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="footer-link group relative inline-flex items-center py-0.5 transition-transform duration-300 ease-out hover:translate-x-1 hover:text-[var(--coral-deep)]"
                        >
                          {link.icon && (
                            <link.icon className="me-2 size-4 text-[var(--ink-soft)] transition-colors duration-300 group-hover:text-[var(--coral-deep)]" />
                          )}
                          <span>{link.title}</span>
                          <span
                            className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[var(--coral-deep)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="footer-link group relative inline-flex items-center py-0.5 transition-transform duration-300 ease-out hover:translate-x-1 hover:text-[var(--coral-deep)]"
                        >
                          <span>{link.title}</span>
                          <span
                            className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[var(--coral-deep)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-soft)] uppercase">
            <span>© {new Date().getFullYear()} ECLIPSE</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span>Kolea, Tipaza · Algeria</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span>
              Built by{" "}
              <a
                href="https://dido.framer.ai"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[var(--coral-deep)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
              >
                Boumedin Himich
              </a>
            </span>
          </div>

          <Magnetic strength={6}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper)] px-4 font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--ink)] uppercase transition-colors duration-300 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
            >
              <span>Top</span>
              <ArrowUp
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
              />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  className,
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={delayed({ duration: DURATION.slow, ease: EASE.out }, delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

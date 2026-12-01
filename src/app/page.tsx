import type { Metadata } from "next";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClubLeaders } from "@/components/club-leaders";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { ScrollScale } from "@/components/motion/scroll-scale";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { EventCard } from "@/components/event-card";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { JoinSection } from "@/components/join-section";
import { SectionHeading } from "@/components/section-heading";
import { getEvents, getLeaders } from "@/lib/content";
import { faqItems } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Eclipse Club - ESGEN",
  },
  description:
    "Join ECLIPSE, ESGEN's scientific & digital student club in Kolea, Algeria. Workshops, research sprints, events and a curious student community — open to all five ESGEN disciplines.",
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Eclipse Club - ESGEN",
    description:
      "Workshops, research sprints, events and community for curious students at ESGEN, Kolea University Hub.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eclipse Club - ESGEN",
    description:
      "Workshops, research sprints, events and community for curious students at ESGEN, Kolea University Hub.",
  },
};

const EventStories = dynamic(() =>
  import("@/components/event-stories").then((mod) => mod.EventStories),
);

export default async function Home() {
  const [events, leaders] = await Promise.all([getEvents(), getLeaders()]);
  const latestEvents = events.slice(0, 3);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <main>
        <section id="showcase" className="members-section page-shell scroll-mt-24">
          <Reveal animation="imageCurtain" className="members-section__visual">
            <ScrollScale fromScale={1.12} toScale={1} drift={34} className="members-section__photo">
              <Image
                src="https://res.cloudinary.com/drzwqhmsd/image/upload/v1796161901/y7ushpxrr6fi29ao76tn.jpg"
                alt="ECLIPSE members photography"
                fill
                priority
                sizes="100vw"
              />
            </ScrollScale>
            <div className="members-section__scrim" aria-hidden="true" />
            <div className="members-section__number">
              <strong className="tabular-nums">
                <CountUp to={40} suffix="+" duration={1.4} />
              </strong>
              <span>
                Active
                <br />
                Members
              </span>
            </div>
            <p className="members-section__caption">
              Growing one question, workshop and conversation at a time.
            </p>
          </Reveal>
        </section>

        <section className="section section--events page-shell">
          <SectionHeading
            eyebrow="What’s in motion"
            title={
              <>
                Latest <em>events.</em>
              </>
            }
            copy="The latest three moments from the ECLIPSE calendar."
            action={
              <Link href="/events" className="text-link group">
                <span>View all events</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                />
              </Link>
            }
          />
          {latestEvents.length ? (
            <>
              <div className="mb-10">
                <Suspense fallback={null}>
                  <EventStories events={latestEvents} />
                </Suspense>
              </div>
              <Stagger className="event-grid">
                {latestEvents.map((event, index) => (
                  <StaggerItem key={event.id}>
                    <EventCard event={event} index={index} />
                  </StaggerItem>
                ))}
              </Stagger>
            </>
          ) : (
            <Reveal>
              <div className="content-empty">
                <p className="eyebrow">Calendar in preparation</p>
                <h3>New ECLIPSE events will appear here.</h3>
                <p>The programme will be published as the club confirms each date.</p>
              </div>
            </Reveal>
          )}
        </section>

        <section className="leaders-section">
          <ClubLeaders leaders={leaders} />
        </section>

        <section id="faqs" className="section faq-section page-shell scroll-mt-24">
          <SectionHeading
            eyebrow="Good to know"
            title={
              <>
                Questions, <em>answered.</em>
              </>
            }
          />
          <Reveal>
            <Faq />
          </Reveal>
        </section>

        <JoinSection />
      </main>
    </>
  );
}

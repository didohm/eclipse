import { Suspense } from "react";
import dynamic from "next/dynamic";
import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import { EventCard } from "@/components/event-card";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { TextReveal } from "@/components/motion/text-reveal";
import { getEvents } from "@/lib/content";
import { site } from "@/lib/site";

const EventStories = dynamic(() =>
  import("@/components/event-stories").then((mod) => mod.EventStories),
);

export const metadata: Metadata = {
  title: "Events — Workshops, Research & Gatherings",
  description:
    "Browse ECLIPSE events at ESGEN, Kolea: student workshops, research sprints, discoveries and community gatherings. Find the next spark.",
  alternates: { canonical: `${site.url}/events` },
  openGraph: {
    type: "website",
    url: `${site.url}/events`,
    title: "ECLIPSE Events — Workshops, Research & Gatherings",
    description:
      "Workshops, discoveries, conversations and things built together at ESGEN, Kolea University Hub.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ECLIPSE Events — Workshops, Research & Gatherings",
    description:
      "Workshops, discoveries, conversations and things built together at ESGEN, Kolea University Hub.",
  },
};

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <main className="inner-page events-page">
      <section className="page-intro page-shell events-intro">
        <div>
          <p className="eyebrow">02 — ECLIPSE calendar</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.05}
            stagger={0.11}
            lines={[
              "Find the next",
              <em key="spark">spark.</em>,
            ]}
          />
          <Reveal immediate delay={0.18}>
            <p>Workshops, discoveries, conversations, and the things we are building together.</p>
          </Reveal>
        </div>
      </section>

      {events.length > 0 && (
        <section className="page-shell">
          <Suspense fallback={null}>
            <EventStories events={events} />
          </Suspense>
        </section>
      )}

      <section className="events-page section page-shell">
        {events.length ? (
          <Stagger className="event-grid event-grid--all" amount={0.06}>
            {events.map((event, index) => (
              <StaggerItem key={event.id}>
                <EventCard event={event} index={index} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Reveal>
            <div className="content-empty content-empty--large">
              <CalendarDays size={27} aria-hidden="true" />
              <p className="eyebrow">The calendar is being prepared</p>
              <h2>The first ECLIPSE events will be announced here.</h2>
            </div>
          </Reveal>
        )}
      </section>
    </main>
  );
}

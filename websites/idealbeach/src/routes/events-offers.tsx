import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { usePageMotion } from "@/lib/motion";
import { PageHero } from "@/components/site/PageHero";
import { SplitText } from "@/components/site/SplitText";
import { BOOKING_URL } from "@/lib/site";
import { Door } from "@/components/site/Door";
import { EVENTS } from "@/lib/places";

export const Route = createFileRoute("/events-offers")({
  head: () => ({
    meta: [
      { title: "Events | Ideal Beach Resort" },
      { name: "description", content: "Weddings and conferences by the Bay of Bengal at Ideal Beach Resort, Mahabalipuram." },
      { property: "og:title", content: "Events | Ideal Beach Resort" },
      { property: "og:description", content: "Weddings and conferences by the Bay of Bengal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsOffers,
});

function EventsOffers() {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <PageHero eyebrow="Gather by the sea" title="Events" intro="From a boardroom for sixteen to a lawn for three thousand." image="/photos/dance.webp" alt="A cultural performance at Ideal Beach Resort" />
      <section data-theme="light" className="bg-background px-6 py-32 md:px-10 md:py-44">
        <div className="mx-auto max-w-[1600px]">
          <SplitText text="Occasions, made coastal." className="mb-20 font-display text-6xl md:text-8xl" />
          <div className="grid items-end gap-x-8 gap-y-20 md:grid-cols-12">
            {EVENTS.map((e, i) => <Door key={e.slug} to={e.to} img={e.img} alt={e.alt} name={e.name} line={e.line} width={e.wide} height={e.high} className={["md:col-span-8", "md:col-span-5", "md:col-span-6 md:col-start-7"][i] ?? ""} />)}
          </div>
        </div>
      </section>
      <section data-theme="dark" className="bg-ocean px-6 py-32 text-ink-foreground md:px-10">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p data-reveal className="mb-6 text-xs uppercase tracking-[0.3em] text-ink-muted">Staying over</p>
            <SplitText text="The sea is included." className="max-w-3xl font-display text-5xl leading-[1.02] md:text-7xl" />
            <p data-reveal className="mt-6 text-ink-muted">Rates and dates are on the hotel’s own booking site.</p>
          </div>
          <a data-reveal href={BOOKING_URL} target="_blank" rel="noreferrer" className="rounded-full bg-accent px-10 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent-foreground transition-transform hover:scale-105">Check availability</a>
        </div>
      </section>
    </div>
  );
}

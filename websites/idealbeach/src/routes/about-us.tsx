import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { usePageMotion } from "@/lib/motion";
import { PageHero } from "@/components/site/PageHero";
import { SplitText } from "@/components/site/SplitText";
import { Frame } from "@/components/site/Frame";
import pallava from "@/assets/pallava-suite.jpg";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Ideal Beach Resort | Our story" },
      { name: "description", content: "The story of Ideal Beach Resort — a family-run beachfront retreat on the East Coast Road, Mahabalipuram." },
      { property: "og:title", content: "About Ideal Beach Resort | Our story" },
      { property: "og:description", content: "A family-run beachfront retreat on the East Coast Road, Mahabalipuram." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const VALUES = [
  { k: "Shade", v: "Coconut palms over huts and hammocks, across twelve green acres." },
  { k: "Sea", v: "A private beach on the Bay of Bengal, open from nine to six." },
  { k: "Service", v: "Family run since 1978. The house motto: the extra mile for a smile." },
];

function About() {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <PageHero eyebrow="Our story" title="Truly Ideal" intro="In 1978 a tea planter from Sri Lanka, P.M. Dharmalingam, chose this shore. His family still runs it." image="/site-assets/ideal-resort-slide-1.jpg" alt="The life-size chessboard under the palms at Ideal Beach Resort" />
      <section data-theme="light" className="bg-background px-6 py-32 md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1600px] items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <SplitText text="It began with two rooms." className="font-display text-5xl leading-[1.02] md:text-7xl" />
            <p data-reveal className="mt-10 max-w-lg text-lg leading-relaxed text-muted-foreground">The first two are still here, now called the Garden View Rooms. More followed as the years went by, and with their son, Bose Dharmalingam, the family opened a sister resort in Thanjavur.</p>
          </div>
          <Frame src={pallava} alt="The teak-lined Pallava Suite" className="aspect-[4/5] md:col-span-5 md:col-start-8" amount={12} width={1200} height={1504} />
        </div>
      </section>
      <section data-theme="dark" className="bg-ink px-6 py-32 text-ink-foreground md:px-10">
        <div data-stagger className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-3">
          {VALUES.map((x) => (
            <div key={x.k} className="border-t border-ink-foreground/20 pt-10">
              <h3 className="font-display text-6xl italic">{x.k}</h3>
              <p className="mt-6 max-w-xs leading-relaxed text-ink-muted">{x.v}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

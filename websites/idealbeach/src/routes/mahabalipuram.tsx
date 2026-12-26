import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { usePageMotion } from "@/lib/motion";
import { PageHero } from "@/components/site/PageHero";
import { SplitText } from "@/components/site/SplitText";
import { Frame } from "@/components/site/Frame";

export const Route = createFileRoute("/mahabalipuram")({
  head: () => ({
    meta: [
      { title: "Mahabalipuram | Shore temples near Ideal Beach Resort" },
      { name: "description", content: "Explore Mahabalipuram's UNESCO Pallava monuments, stone-carvers' workshops and fishing villages from Ideal Beach Resort." },
      { property: "og:title", content: "Mahabalipuram | Shore temples near Ideal Beach Resort" },
      { property: "og:description", content: "UNESCO Pallava monuments, stone carvers and fishing villages — minutes from the resort." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Mahabalipuram,
});

const SIGHTS = [
  { img: "lion", alt: "Women in yellow saris beside a stone lion at the Shore Temple", name: "Shore Temple", body: "Built in the 8th century, its granite towers face the sunrise over the Bay of Bengal." },
  { img: "relief", alt: "Crowded carved relief with a life-size elephant", name: "Arjuna's Penance", body: "One of the world's largest open-air rock reliefs: gods, elephants and ascetics carved in a single boulder." },
  { img: "rathas", alt: "Two carved stone chariot temples under a yellow evening sky", name: "Pancha Rathas", body: "Five temples in the shape of chariots, each cut whole from a single rock." },
  { img: "boulder", alt: "Huge round boulder resting on a slope", name: "Krishna's Butterball", body: "A 250-tonne boulder balanced impossibly on a slope for thirteen centuries." },
];

function Mahabalipuram() {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <PageHero eyebrow="The town next door" title="Mahabalipuram" intro="A UNESCO World Heritage town of the Pallava kings, where stone carvers still work in the lanes behind the temples." image="/photos/temple.webp" alt="Women in red saris on the grass before the Shore Temple" />
      <section data-theme="light" className="bg-background px-6 py-32 md:px-10 md:py-44">
        <div className="mx-auto max-w-[1600px]">
          <SplitText text="Four wonders, one morning." className="mb-20 max-w-4xl font-display text-5xl leading-[1.02] md:text-7xl" />
          <div className="sights">
            {SIGHTS.map((s) => (
              <figure key={s.name} data-unveil className="group">
                {s.img ? <div className="frame"><div data-parallax={8}><img src={`/photos/${s.img}.webp`} alt={s.alt} className="zoom" loading="lazy" /></div></div> : null}
                <figcaption><h3 className="font-display">{s.name}</h3><p>{s.body}</p></figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-24 max-w-3xl text-sm text-muted-foreground">Temple photographs: Vyacheslav Argenberg (CC BY 4.0), Vinayaraj, Timothy A. Go and Oleg Yunakov (CC BY-SA 4.0), and Dey.sandip (CC BY-SA 3.0), from Wikimedia Commons, cropped.</p>
        </div>
      </section>
      <section data-theme="dark" className="bg-ink px-6 py-32 text-ink-foreground md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1600px] items-center gap-16 md:grid-cols-2">
          <div>
            <SplitText text="Go at first light." className="font-display text-5xl leading-[1.02] md:text-7xl" />
            <p data-reveal className="mt-10 max-w-lg text-lg leading-relaxed text-ink-muted">The hotel’s travel desk arranges cars and plans the route. Start before the heat and you can see all four, stop at a stone-carver’s yard, and be back for a swim when the pool opens at nine.</p>
            <Link to="/events-offers" data-reveal className="mt-12 inline-block rounded-full border border-current px-8 py-3 text-xs uppercase tracking-[0.25em] transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground">Plan your stay</Link>
          </div>
          <Frame src="/photos/elephants.webp" alt="Carved elephants on the great relief" className="aspect-[4/3]" amount={12} width={1800} height={1013} />
        </div>
      </section>
    </div>
  );
}

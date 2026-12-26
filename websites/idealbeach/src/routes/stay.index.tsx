import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Door } from "@/components/site/Door";
import { SplitText } from "@/components/site/SplitText";
import { usePageMotion } from "@/lib/motion";
import { ROOMS } from "@/lib/places";
import { BOOKING_URL } from "@/lib/site";

export const Route = createFileRoute("/stay/")({
  head: () => ({ meta: [{ title: "Rooms, suites and villas | Ideal Beach Resort" }, { name: "description", content: "Five ways to stay at Ideal Beach Resort, Mahabalipuram, from a 370 sq ft garden room to a 650 sq ft sea view villa. Compare size, view and beds." }] }),
  component: Stay,
});

function Stay() {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <section data-theme="light" className="list-top">
        <SplitText as="h1" text="Five ways to stay." className="font-display" />
        <p>Each one has its own portico or balcony. What changes is the size and what you see from it.</p>
      </section>
      <section data-theme="light" className="list-doors">
        {ROOMS.map((r, i) => <Door key={r.slug} to={r.to} img={r.img} alt={r.alt} name={r.name} line={`${r.size} sq ft, ${r.view.toLowerCase()} view`} width={r.wide} height={r.high} className={`d${i}`} />)}
      </section>
      <section data-theme="dark" className="compare">
        <SplitText text="Side by side, drawn to scale" className="font-display" />
        <div data-stagger>
          {ROOMS.map((r) => (
            <Link key={r.slug} to={r.to as "/"} viewTransition className="group">
              <span className="plan" style={{ width: `${Math.sqrt(r.size / 650) * 100}%` }}><b className="font-display">{r.size}</b><i>sq ft</i></span>
              <strong className="font-display">{r.name}</strong><span>{r.view} view</span><span>{r.bed}</span><span>{r.sleeps}</span>
            </Link>
          ))}
        </div>
        <a className="pill" href={BOOKING_URL} target="_blank" rel="noreferrer">Check dates</a>
      </section>
    </div>
  );
}

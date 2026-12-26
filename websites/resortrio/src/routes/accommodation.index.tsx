import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Door } from "@/components/site/Door";
import { Listing } from "@/components/site/Listing";
import { ROOMS, type Party } from "@/lib/places";

const PARTIES: [Party | "all", string][] = [["all", "anyone"], ["two", "two or three of us"], ["four", "a family of four"], ["house", "the whole gang"]];

export const Route = createFileRoute("/accommodation/")({
  validateSearch: (s: Record<string, unknown>): { for?: Party } => (s["for"] === "two" || s["for"] === "four" || s["for"] === "house" ? { for: s["for"] } : {}),
  head: () => ({ meta: [{ title: "Rooms, suites and villas | Resort Rio, Goa" }, { name: "description", content: "Thirteen ways to stay at Resort Rio, Arpora, from a 280 sq ft Deluxe Room to a 2,800 sq ft villa with its own plunge pool." }] }),
  component: Rooms,
});

function Rooms() {
  const [who, setWho] = useState<Party | "all">(Route.useSearch().for ?? "all");
  const shown = ROOMS.filter((r) => who === "all" || r.party === who);
  const pick = (p: Party | "all") => {
    const go = () => setWho(p);
    const doc = document as Document & { startViewTransition?: (f: () => void | Promise<void>) => unknown };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return go();
    document.querySelectorAll<HTMLElement>("[data-pic]").forEach((el) => (el.style.viewTransitionName = "none"));
    doc.startViewTransition(async () => { go(); await new Promise((r) => setTimeout(r, 30)); });
  };
  return (
    <Listing title="Thirteen doors" intro="Rooms, suites and villas across the resort. Say who is coming and the list gets shorter." places={ROOMS}>
      <section data-theme="light" className="rooms">
        <div className="who" role="group" aria-label="Who is coming?"><span>A room for</span>{PARTIES.map(([k, l]) => <button key={k} type="button" aria-pressed={who === k} onClick={() => pick(k)}>{l}</button>)}</div>
        <p className="sr-only" aria-live="polite">{shown.length} ways to stay</p>
        <div className="arches">{shown.map((r) => <div key={r.slug} className="slot" style={{ viewTransitionName: `r-${r.slug}` }}><Door to={r.to} img={r.img} alt={r.alt} name={r.name} line={`${r.wing}, ${r.size.toLowerCase()}`} ratio="4 / 5" /></div>)}</div>
      </section>
    </Listing>
  );
}

import { useRef, type ReactNode } from "react";
import { usePageMotion } from "@/lib/motion";
import type { Place } from "@/lib/places";
import { Door } from "./Door";
import { SplitText } from "./SplitText";

export function Listing({ title, intro, places, children }: { title: string; intro: string; places: Place[]; children?: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <section data-theme="light" className="lt"><SplitText as="h1" text={title} /><p>{intro}</p></section>
      {children ?? <section data-theme="light" className={`arches ll n${places.length}`} data-stagger>{places.map((p) => <Door key={p.slug} to={p.to} img={p.img} alt={p.alt} name={p.name} line={p.line} ratio="4 / 5" />)}</section>}
    </div>
  );
}

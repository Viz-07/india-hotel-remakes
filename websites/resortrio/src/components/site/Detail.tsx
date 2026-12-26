import { useRef } from "react";
import { usePageMotion } from "@/lib/motion";
import { BOOKING_URL } from "@/lib/site";
import type { Place } from "@/lib/places";
import { Door } from "./Door";
import { SplitText } from "./SplitText";

/** One topic, one page. The arch you clicked grows into the arch at the top. */
export function Detail({ place, others, next, kind, room }: { place: Place; others: Place[]; next: string; kind?: string; room?: boolean }) {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <section data-theme="light" className="dt">
        <div className="dt-pic arch" data-carry data-pic><img src={`/photos/${place.img}.webp`} alt={place.alt} fetchPriority="high" /></div>
        <div className="dt-side">
          {kind ? <p>{kind}</p> : null}
          <h1>{place.name}</h1>
          <p className="dt-line">{place.line}</p>
          <dl>{place.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="dt-act">
            {room ? <a className="pill" href={BOOKING_URL} target="_blank" rel="noreferrer">Check dates</a> : place.call ? <a className="pill" href={place.call[1]}>Call {place.call[0]}</a> : null}
            {place.more ? <a className="line" href={place.more} target="_blank" rel="noreferrer">More from the resort</a> : null}
          </p>
        </div>
      </section>
      <section data-theme="light" className="dw">
        <SplitText as="p" text={place.text} />
        {place.has ? <ul data-stagger>{place.has.map((h) => <li key={h}>{h}</li>)}</ul> : null}
      </section>
      <section data-theme="light" className="ds">
        {place.shots.map(([img, alt, cap]) => <figure key={img} data-unveil><div className="frame"><div data-parallax={7}><img src={`/photos/${img}.webp`} alt={alt} className="zoom" loading="lazy" /></div></div>{cap ? <figcaption>{cap}</figcaption> : null}</figure>)}
      </section>
      <section data-theme="light" className="dn">
        <SplitText text={next} />
        <div className="arches" data-stagger>{others.map((o) => <Door key={o.slug} to={o.to} img={o.img} alt={o.alt} name={o.name} line={o.line} ratio="4 / 5" />)}</div>
      </section>
    </div>
  );
}

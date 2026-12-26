import { useRef } from "react";
import { usePageMotion } from "@/lib/motion";
import { BOOKING_URL, CONTACT } from "@/lib/site";
import type { Place } from "@/lib/places";
import { Door } from "./Door";
import { SplitText } from "./SplitText";

/** One topic, one page: the photograph you clicked, what it is, what comes with it, and where to go next. */
export function Detail({ place, others, next, room }: { place: Place; others: Place[]; next: string; room?: boolean }) {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page} key={place.slug}>
      <section data-theme="light" className="detail-top">
        <h1 className="font-display">{place.name}</h1>
        <div className="detail-pic" data-carry data-pic><img src={`/photos/${place.img}.webp`} alt={place.alt} width={place.wide} height={place.high} fetchPriority="high" /></div>
        <div className="detail-side">
          <p className="detail-line font-display">{place.line}</p>
          <dl>{place.facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
          <p className="detail-act">
            {room ? <a className="pill" href={BOOKING_URL} target="_blank" rel="noreferrer">Check dates</a> : <a className="pill" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(place.name)}`}>{place.ask ?? "Ask the hotel"}</a>}
            <a className="underline underline-offset-4" href={CONTACT.phones[0]!.href}>{CONTACT.phones[0]!.label}</a>
          </p>
        </div>
      </section>
      <section data-theme="light" className="detail-words">
        <SplitText as="p" text={place.text} className="font-display" />
        {place.has ? <ul data-stagger>{place.has.map((h) => <li key={h}>{h}</li>)}</ul> : null}
      </section>
      <section data-theme="light" className={`detail-shots n${place.shots.length}`}>
        {place.shots.map(([img, alt, cap]) => (
          <figure key={img} data-unveil><div className="frame"><div data-parallax={7}><img src={`/photos/${img}.webp`} alt={alt} className="zoom" loading="lazy" /></div></div>{cap ? <figcaption>{cap}</figcaption> : null}</figure>
        ))}
      </section>
      <section data-theme="dark" className="detail-next">
        <SplitText text={next} className="font-display" />
        <div data-stagger>{others.map((o) => <Door key={o.slug} to={o.to} img={o.img} alt={o.alt} name={o.name} line={o.line} width={o.wide} height={o.high} />)}</div>
      </section>
    </div>
  );
}

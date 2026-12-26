import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Door, carry } from "@/components/site/Door";
import { SplitText } from "@/components/site/SplitText";
import { gsap, prefersReducedMotion, usePageMotion } from "@/lib/motion";
import { DINING, EVENTS, ROOMS, WELLNESS, type Place } from "@/lib/places";
import { BOOKING_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Resort Rio | Rooms, villas, weddings and Rio World in Arpora, Goa" },
      { name: "description", content: "460+ rooms and villas beside the Baga River in Arpora, North Goa, with four restaurants, a spa, wedding settings and the 42,000 sq ft Rio World." },
      { property: "og:title", content: "Resort Rio, Goa" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

const WALK: Place[] = [ROOMS[10]!, DINING[0]!, WELLNESS[1]!, EVENTS[0]!, WELLNESS[0]!, DINING[1]!, EVENTS[1]!];
const STACK: [string, string, string][] = [
  ["wgarden", "Garden aisle lined with marigolds", "Haldi in the garden"],
  ["wpool", "Flower arch with palms and white chairs at sunset", "Vows beside the pool"],
  ["wball", "Flower-framed stage and patterned dance floor", "Sangeet in the ballroom"],
  ["wroof", "Terrace set for dinner under an orange sky", "Dinner with the whole sky"],
];

function Home() {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <div data-theme="dark"><Arcade /></div>

      <section data-theme="light" className="stay">
        <SplitText text="Who is coming?" />
        <p data-reveal>There are 460-odd rooms and thirteen kinds of them. Start with the people.</p>
        <div className="three">
          {([["two", "royal", "White living room with a balcony view", "Two of us", "Rooms and suites, up to 1,150 sq ft"], ["four", "tworoom", "Bedroom with a second room beyond", "Four of us", "Two bedrooms, two bathrooms"], ["house", "villas", "White two-storey villas with balconies and lawn", "All of us", "Villas with three or four bedrooms"]] as const).map(([k, img, alt, name, line]) => (
            <Link key={k} to="/accommodation" search={{ for: k }} viewTransition className="door">
              <span className="frame"><span className="block" data-parallax={8}><img src={`/photos/${img}.webp`} alt={alt} className="zoom" loading="lazy" /></span></span>
              <span className="door-name"><b>{name}</b><i>{line}</i></span>
            </Link>
          ))}
        </div>
      </section>

      <section data-theme="light" className="table">
        <Door to="/dining/aur-jalsa" img="jalsa" alt="Painted dining hall with cusped arches and low tables" name="Aur Jalsa" line="Lunch and dinner, every bowl refilled" ratio="3 / 2" amount={6} className="hall" />
        <div className="t-say"><SplitText text="Take off your shoes. Bring an appetite." /><p data-reveal>Aur Jalsa is pure vegetarian: Gujarati and Rajasthani thalis at low tables, under a painted ceiling.</p><p data-reveal><Link to="/dining" className="line">All four restaurants</Link></p></div>
        <Door to="/dining/aur-jalsa" img="thali" alt="Large thali with many small bowls, seen from above" name="One thali" line="Yes, for one" ratio="1 / 1" amount={10} className="plate" />
      </section>

      <section data-theme="dark" className="wed">
        <div className="wed-say"><SplitText text="A wedding with four different views" /><p>Each function gets its own setting, and the guests get a lift home that takes two minutes.</p><p><Link to={"/celebrations/weddings" as "/"} viewTransition className="pill">Weddings at Rio</Link></p></div>
        <div className="stack">
          {STACK.map(([img, alt, name], i) => (
            <Link key={img} to={"/celebrations/weddings" as "/"} viewTransition className="leaf" style={{ top: `calc(84px + ${i * 58}px)` }} onClick={(e) => carry(e.currentTarget)}>
              <b>{name}</b><span data-pic><img src={`/photos/${img}.webp`} alt={alt} loading="lazy" /></span>
            </Link>
          ))}
        </div>
      </section>

      <div data-theme="dark"><World /></div>

      <section data-theme="light" className="slow">
        <SplitText text="And on the last day, nothing" />
        <Door to="/wellness/pool" img="pool2" alt="Pink evening sky over the pool and arcades" name="The pool" line="Pink at half past six" ratio="3 / 2" className="s1" />
        <Door to="/wellness/spa" img="spa2" alt="Two treatment beds beneath carved white panels" name="Rio Luxury Spa" line="8 am to 8 pm" ratio="4 / 5" amount={12} className="s2" />
      </section>
    </div>
  );
}

/** The front of the resort narrows into one of its own arches, and the rest of the arcade walks past. */
function Arcade() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia(el);
    mm.add("(min-width: 901px)", () => {
      const q = gsap.utils.selector(el), track = q(".walk")[0] as HTMLElement;
      const far = () => track.scrollWidth - innerWidth;
      const shape = () => { const w = innerHeight * 0.58, l = innerWidth * 0.5; return `inset(${innerHeight * 0.15}px ${innerWidth - l - w}px ${innerHeight * 0.13}px ${l}px round ${w / 2}px ${w / 2}px 10px 10px)`; };
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: () => `+=${far() + innerHeight * 0.9}`, scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });
      tl.fromTo(q(".face"), { clipPath: "inset(0px 0px 0px 0px round 0px 0px 0px 0px)" }, { clipPath: shape, ease: "power1.inOut", duration: 0.24 }, 0)
        .fromTo(q(".face img"), { scale: 1.12 }, { scale: 1, ease: "none", duration: 0.24 }, 0)
        .to(q(".shade"), { opacity: 0, duration: 0.2 }, 0)
        .fromTo(q(".walk .door"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.012, duration: 0.16, ease: "power2.out" }, 0.12)
        .to(track, { x: () => -far(), ease: "none", duration: 0.74 }, 0.26);
      const reach = (e: FocusEvent) => {
        const door = (e.target as HTMLElement).closest<HTMLElement>(".walk .door"), st = tl.scrollTrigger;
        if (door && st && door.matches(":focus-visible")) { el.scrollLeft = 0; track.parentElement!.scrollLeft = 0; window.scrollTo(0, st.start + (st.end - st.start) * (0.26 + 0.74 * Math.min(1, Math.max(0, (door.offsetLeft - innerWidth * 0.3) / far())))); }
      };
      el.addEventListener("focusin", reach);
      return () => el.removeEventListener("focusin", reach);
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={ref} className="arcade" aria-label="Resort Rio">
      <div className="walk">
        <div className="first">
          <div className="face"><img src="/photos/front.webp" alt="Resort Rio lit up at dusk among the hills of Arpora" fetchPriority="high" width={1600} height={981} /><span className="shade" /></div>
          <div className="hello"><h1>Come in by the river.</h1><p>460 rooms and villas, four restaurants and some very large weddings, beside the Baga in Arpora, North Goa.</p><p><a className="pill" href={BOOKING_URL} target="_blank" rel="noreferrer">Check dates</a></p></div>
        </div>
        {WALK.map((p) => <Door key={p.slug} to={p.to} img={p.img} alt={p.alt} name={p.name} line={p.line} ratio="4 / 5" amount={0.01} />)}
      </div>
    </section>
  );
}

/** Rio World starts as a doorway and opens until you can count the chairs. */
function World() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".w-pic", { clipPath: "inset(16% 34% 0% 34% round 50vw 50vw 0 0)" }, { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0 0)", ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "+=90%", scrub: 0.6, pin: true, anticipatePin: 1 } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="world">
      <div className="w-pic"><img src="/photos/world.webp" alt="Vast ballroom filled with seated delegates" loading="lazy" /></div>
      <div className="w-say">
        <h2>42,000 square feet, one roof</h2>
        <dl><div><dt>people in a convention</dt><dd>2,500</dd></div><div><dt>seats at Rio Fiesta</dt><dd>1,200</dd></div><div><dt>chefs</dt><dd>75+</dd></div></dl>
        <Link to={"/celebrations/rio-world" as "/"} viewTransition className="pill">Rio World</Link>
      </div>
    </section>
  );
}

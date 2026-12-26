import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { gsap, prefersReducedMotion, usePageMotion, scrollToTarget } from "@/lib/motion";
import { SplitText } from "@/components/site/SplitText";
import { BOOKING_URL } from "@/lib/site";
import { Door } from "@/components/site/Door";
import { ROOMS } from "@/lib/places";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ideal Beach Resort | Beachfront stays in Mahabalipuram" },
      { name: "description", content: "Cottages, villas and seafood under the palms — a beachfront resort on the Bay of Bengal beside Mahabalipuram's shore temples." },
      { property: "og:title", content: "Ideal Beach Resort | Beachfront stays in Mahabalipuram" },
      { property: "og:description", content: "Cottages, villas and seafood under the palms on the Bay of Bengal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  return (
    <div ref={page}>
      <div data-theme="dark"><Hero /></div>

      <section data-theme="light" className="bg-background px-6 py-32 md:px-10 md:py-48">
        <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-12">
          <p data-reveal className="text-xs uppercase tracking-[0.3em] text-muted-foreground md:col-span-3">Beside the Bay</p>
          <div className="md:col-span-9">
            <SplitText text="Twelve acres of palms, one long stretch of sand, and the oldest temples on the coast for neighbours." className="font-display text-4xl leading-[1.05] md:text-7xl" />
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <p data-reveal className="text-lg leading-relaxed text-muted-foreground">Ideal Beach Resort sits on the East Coast Road just north of Mahabalipuram — far enough to hear only the waves, close enough to walk the UNESCO monuments at dawn.</p>
              <p data-reveal="0.1" className="text-lg leading-relaxed text-muted-foreground">Rooms open onto gardens and sea. Days drift between the pool, the beach and long lunches in the shade.</p>
            </div>
          </div>
        </div>
      </section>

      <div data-theme="light"><Rooms /></div>

      <section data-theme="dark" className="bg-ink px-6 py-32 text-ink-foreground md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1600px] items-center gap-16 md:grid-cols-12">
          <Door to="/mahabalipuram" img="temple" alt="Women in red saris on the grass before the Shore Temple" name="The Shore Temple" line="Two and a half kilometres away" ratio="4 / 5" amount={12} className="md:col-span-6" />
          <div className="md:col-span-5 md:col-start-8">
            <SplitText text="Thirteen centuries of carved granite, just down the road." className="font-display text-5xl leading-[1.02] md:text-7xl" />
            <p data-reveal className="mt-10 max-w-lg text-lg leading-relaxed text-ink-muted">The Pallava kings cut temples out of living rock here. Go early, before the heat and the buses, and be back for breakfast.</p>
          </div>
        </div>
      </section>

      <section data-theme="light" className="bg-secondary px-6 py-32 md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1600px] items-end gap-x-8 gap-y-20 md:grid-cols-12">
          <SplitText text="Dinner is outside. The bar is the colour of toffee." className="font-display text-5xl leading-[1.02] md:col-span-9 md:text-8xl" />
          <Door to="/resort/dining" img="dinner" alt="Table laid with crab and rice at night" name="Dinner by the beach" line="Sri Lankan and Indian" amount={8} className="md:col-span-7" />
          <Door to="/resort/bar" img="bar" alt="Amber-lit bar with bottles and a bronze statue" name="The bar" ratio="4 / 5" amount={12} className="md:col-span-4 md:col-start-9" />
        </div>
      </section>

      <div data-theme="dark"><Lawn /></div>

      <section data-theme="light" className="bg-background px-6 py-32 md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1600px] items-start gap-x-8 gap-y-16 md:grid-cols-12">
          <SplitText text="Twelve acres of nothing urgent" className="font-display text-6xl leading-[.95] md:col-span-12 md:mb-10 md:text-8xl" />
          <Door to="/resort/beach-and-pool" img="chess" alt="Child moving a life-size chess piece under palms" name="Beach, pool and chess" amount={9} className="md:col-span-8" />
          <Door to="/events/evenings" img="dance" alt="Classical dancer in orange silk on stage" name="Evenings on the deck" ratio="4 / 5" amount={6} className="md:col-span-4 md:mt-40" />
          <Door to="/resort/crafts" img="crafts" alt="Shop lined with bronzes and carvings" name="Things to take home" amount={9} className="md:col-span-5" />
          <Door to="/about-us" img="drums" alt="Drummers in red turbans at a decorated entrance" name="The family behind it" line="Since 1978" amount={9} className="md:col-span-6 md:col-start-7 md:mt-24" />
        </div>
      </section>
    </div>
  );
}

/** Five rooms in a row. On a wide screen the page's own scroll moves them; on a phone you swipe. */
function Rooms() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia(el);
    mm.add("(min-width: 901px)", () => {
      const track = el.querySelector<HTMLElement>(".rail-track")!;
      const far = () => track.scrollWidth - window.innerWidth;
      const slide = gsap.to(track, { x: () => -far(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${far()}`, scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });
      const reach = (e: FocusEvent) => {
        const door = (e.target as HTMLElement).closest<HTMLElement>(".door");
        const st = slide.scrollTrigger;
        if (door && st && (e.target as HTMLElement).matches(":focus-visible")) { el.scrollLeft = 0; window.scrollTo(0, st.start + Math.min(far(), Math.max(0, door.offsetLeft - 80))); }
      };
      el.addEventListener("focusin", reach);
      return () => el.removeEventListener("focusin", reach);
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={ref} id="stay" className="rail">
      <div className="rail-track">
        <div className="rail-head">
          <h2 className="font-display">Five ways to wake up here</h2>
          <p>From a garden room to a villa with the sea at the end of its lawn.</p>
          <Link to="/stay" className="pill">Compare all five</Link>
        </div>
        {ROOMS.map((r, i) => <Door key={r.slug} to={r.to} img={r.img} alt={r.alt} name={r.name} line={`${r.size} sq ft`} ratio={i % 2 ? "1 / 1" : "3 / 2"} amount={0.01} width={r.wide} height={r.high} />)}
      </div>
    </section>
  );
}

/** The hotel photographed the same lawn at noon and at midnight, so scrolling moves the hour. */
function Lawn() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const pic = el.querySelector<HTMLElement>(".lawn-pic")!;
    if (prefersReducedMotion()) { pic.style.setProperty("--n", ".5"); return; }
    const ctx = gsap.context(() => {
      gsap.fromTo(pic, { "--n": 0 }, { "--n": 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "+=110%", scrub: 0.6, pin: true, anticipatePin: 1 } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="lawn">
      <Link to={"/events/weddings" as "/"} viewTransition className="lawn-pic" data-pic aria-label="Weddings by the Bay" onClick={(e) => { document.querySelectorAll<HTMLElement>("[data-carry]").forEach((x) => (x.style.viewTransitionName = "none")); e.currentTarget.style.viewTransitionName = "door"; }}>
        <img src="/photos/lawn.webp" alt="Hundreds of white chairs on a lawn beside the sea" loading="lazy" width={900} height={600} />
        <img src="/photos/night.webp" alt="The same lawn at night, lit for a party" loading="lazy" width={900} height={600} />
      </Link>
      <div>
        <h2 className="font-display">Same lawn. Different hour.</h2>
        <p>Vows with the sea behind them, then dinner and dancing where the chairs were. The Bay View lawn holds up to three thousand.</p>
        <Link to={"/events/weddings" as "/"} viewTransition className="pill">Weddings by the Bay</Link>
        <p className="mt-6"><Link to={"/events/meetings" as "/"} className="underline underline-offset-4">Meetings for 16 to 1,000</Link></p>
      </div>
    </section>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Arrival: the palm cutout blooms open, copy rises.
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo(".cutout", { "--m": 0 }, { "--m": 46, duration: 1.8 })
        .fromTo(".hero-img", { scale: 1.6 }, { scale: 1.3, duration: 2.2 }, 0)
        .from(".hero-word", { yPercent: 120, duration: 1.3, stagger: 0.07 }, 0.5)
        .from(".hero-meta", { opacity: 0, y: 20, duration: 1, stagger: 0.1 }, 0.9);

      // Scroll: cutout expands into the full image, copy lifts away. Scrubbed, reverses at top.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "+=160%", scrub: 1, pin: true, anticipatePin: 1 },
      });
      tl.fromTo(".cutout", { "--m": 46 }, { "--m": 5200, ease: "power3.in", immediateRender: false }, 0)
        .fromTo(".hero-img", { scale: 1.3 }, { scale: 1, ease: "none", immediateRender: false }, 0)
        .to(".hero-copy", { yPercent: -60, opacity: 0, ease: "power1.in", duration: 0.45 }, 0)
        .to(".hero-meta", { opacity: 0, duration: 0.25 }, 0)
        .fromTo(".hero-after", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.3 }, 0.7);
    }, el);
    return () => ctx.revert();
  }, []);

  const words = "Where the palms meet the Bay".split(" ");
  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden bg-ink text-ink-foreground">
      <div className="cutout absolute inset-0">
        <img src="/photos/chess.webp" alt="Child playing on a life-size chessboard under palms, the sea beyond" className="hero-img h-full w-full object-cover" width={1800} height={1199} />
      </div>
      <div className="hero-copy pointer-events-none absolute inset-x-0 top-[14vh] px-6 text-center md:top-[12vh]">
        <p className="hero-meta mb-5 text-xs uppercase tracking-[0.4em] text-ink-muted">Ideal Beach Resort · Mahabalipuram</p>
        <h1 className="font-display text-[13vw] leading-[0.9] md:text-[7.5vw]" aria-label="Where the palms meet the Bay">
          {words.map((w, i) => (
            <span key={i} className="split-line" aria-hidden><span className="hero-word split-word">{w}&nbsp;</span></span>
          ))}
        </h1>
      </div>
      <div className="hero-after absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent px-6 pb-12 pt-40 opacity-0 md:px-10">
        <Link to={"/resort/beach-and-pool" as "/"} viewTransition className="font-display text-5xl underline-offset-8 hover:underline md:text-8xl">Your move.</Link>
        <p className="mt-3 max-w-md text-lg">The chessboard is life size, and the sea is just behind your king.</p>
      </div>
      <div className="absolute inset-x-0 bottom-8 flex items-end justify-between px-6 text-xs uppercase tracking-[0.3em] md:px-10">
        <Link to="/stay" className="hero-meta text-ink-muted hover:text-ink-foreground">Rooms</Link>
        <button type="button" onClick={() => scrollToTarget("#stay")} className="hero-meta flex flex-col items-center gap-3 text-ink-muted hover:text-ink-foreground">
          Scroll <span className="h-10 w-px animate-pulse bg-current" />
        </button>
        <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="hero-meta text-ink-muted hover:text-ink-foreground">Book →</a>
      </div>
    </section>
  );
}

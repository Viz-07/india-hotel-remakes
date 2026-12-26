import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BOOKING_URL, NAV } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  return (
    <header className="top" data-open={open || undefined}>
      <Link to="/" className="name">Resort Rio</Link>
      <nav id="nav" aria-label="Main">
        {NAV.map((n) => <Link key={n.to} to={n.to as "/"} aria-current={pathname.startsWith(n.to) ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</Link>)}
      </nav>
      <a className="book" href={BOOKING_URL} target="_blank" rel="noreferrer">Book</a>
      <button type="button" className="burger" aria-controls="nav" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} />
    </header>
  );
}

export function Footer() {
  return (
    <footer data-theme="dark" className="base">
      <img src="/photos/river.webp" alt="Resort Rio seen across the Baga River at dusk" loading="lazy" />
      <div className="base-in">
        <p className="huge"><a href={BOOKING_URL} target="_blank" rel="noreferrer">The river will wait. Rooms may not.</a></p>
        <div>
          <p>Tambudki, Arpora, Bardez<br />Goa 403518</p>
          <p><a href="tel:+918326658700">+91 832 665 8700</a><br /><a href="tel:+919922996920">+91 99229 96920</a></p>
          <p><a href="mailto:reservations@resortrio.com">reservations@resortrio.com</a><br /><Link to="/discover">Everything on one page</Link></p>
        </div>
        <p className="legal">Independent design proposal. Not the official website.</p>
      </div>
    </footer>
  );
}

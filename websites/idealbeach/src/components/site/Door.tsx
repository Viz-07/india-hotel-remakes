import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

/** The clicked photograph travels: it becomes the photograph at the top of the page it opens. */
export function carry(from: HTMLElement) {
  document.querySelectorAll<HTMLElement>("[data-carry]").forEach((el) => (el.style.viewTransitionName = "none"));
  const pic = from.querySelector<HTMLElement>("[data-pic]");
  if (pic) pic.style.viewTransitionName = "door";
}

type Props = { to: string; img: string; alt: string; name: string; line?: string; className?: string; ratio?: string; amount?: number; width?: number; height?: number; children?: ReactNode };

/** A photograph that leads somewhere. Drift is on the outer layer, hover zoom on the inner image. */
export function Door({ to, img, alt, name, line, className = "", ratio = "3 / 2", amount = 8, width, height, children }: Props) {
  return (
    <Link to={to as "/"} viewTransition className={`door ${className}`} onClick={(e) => carry(e.currentTarget)}>
      <span className="frame" data-pic style={{ aspectRatio: ratio } as CSSProperties}>
        <span className="block" data-parallax={amount}><img src={`/photos/${img}.webp`} alt={alt} className="zoom" loading="lazy" width={width} height={height} /></span>
      </span>
      <span className="door-name"><b>{name}</b>{line ? <i>{line}</i> : null}</span>
      {children}
    </Link>
  );
}

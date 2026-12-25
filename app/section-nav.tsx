"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type SectionLink = { hash: string; href: string; label: string; className?: string };

/** Main navigation that marks the section currently in the middle of the viewport. */
export function SectionNav({ label, links }: { label: string; links: SectionLink[] }) {
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState("");
  const nav = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const marked = hovered || active;

  // One pill slides to the hovered link, or back to the current section
  useEffect(() => {
    const place = () => {
      const target = nav.current!.querySelector<HTMLElement>(`[data-hash="${marked}"] .nav-label`);
      const style = marker.current!.style;
      if (target?.offsetWidth) {
        style.width = `${target.offsetWidth}px`;
        style.transform = `translateX(${target.offsetLeft}px)`;
      }
      style.opacity = target?.offsetWidth ? "1" : "0";
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [marked]);

  useEffect(() => {
    const sections = document.querySelectorAll("#experience, #projects");
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      setActive((current) => entries.reduce(
        (next, entry) => entry.isIntersecting ? entry.target.id : next === entry.target.id ? "" : next,
        current,
      ));
    }, { rootMargin: "-40% 0px -59% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav ref={nav} aria-label={label} className="site-nav" onPointerLeave={() => setHovered("")}>
      <span ref={marker} className="nav-marker" aria-hidden="true" />
      {links.map((link) => (
        <Link key={link.hash} href={link.href} className={link.className} data-hash={link.hash} onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(link.hash); }} aria-current={active === link.hash ? "location" : undefined}>
          <span className="nav-label">{link.label}</span>
        </Link>
      ))}
    </nav>
  );
}

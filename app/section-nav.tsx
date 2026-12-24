"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type SectionLink = { hash: string; href: string; label: string; className?: string };

/** Main navigation that marks the section currently in the middle of the viewport. */
export function SectionNav({ label, links }: { label: string; links: SectionLink[] }) {
  const [active, setActive] = useState("");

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
    <nav aria-label={label} className="site-nav">
      {links.map((link) => (
        <Link key={link.hash} href={link.href} className={link.className} aria-current={active === link.hash ? "location" : undefined}>
          <span className="nav-label">{link.label}</span>
        </Link>
      ))}
    </nav>
  );
}

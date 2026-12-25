"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, ViewTransition } from "react";
import type { Language, Project } from "./portfolio-data";

// Small offsets so the cards look dropped by hand, some overlapping the next
const LOOSE = [{ x: 0, y: -1.5, tilt: 1 }, { x: 4, y: 2, tilt: 2.5 }, { x: -5, y: -1, tilt: -1.5 }, { x: 2, y: 1.5, tilt: 1.5 }, { x: -3, y: -2, tilt: -2 }];

type Card = Pick<Project, "id" | "name" | "highlight" | "image" | "tech">;

/** Cards that travel sideways while the page scrolls down. The section's height comes from CSS. */
export function ProjectSlide({ lang, projects }: { lang: Language; projects: Card[] }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  const measure = () => {
    const box = section.current!.getBoundingClientRect();
    const stage = section.current!.firstElementChild as HTMLElement;
    const top = parseFloat(getComputedStyle(stage).top);
    return {
      top: box.top - top,
      height: stage.offsetHeight,
      travel: box.height - stage.offsetHeight,
      distance: track.current!.scrollWidth - stage.clientWidth,
      width: stage.clientWidth,
    };
  };

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!section.current || !track.current) return; // a last frame after leaving the page
      const { top, height, travel, distance, width } = measure();
      if (top > height * 1.2 || top < -travel - height * 1.2) return;
      const progress = Math.min(1, Math.max(0, -top / travel));
      // Slide in from the right while the section arrives
      const arriving = reduced.matches ? 0 : Math.min(1, Math.max(0, top / height)) * width * 0.35;
      const x = arriving - progress * distance;
      track.current.style.transform = `translate3d(${x}px, 0, 0)`;
      const cards = track.current.children as HTMLCollectionOf<HTMLElement>;
      let nearest = 1;
      let active = projects[0].id;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const loose = LOOSE[i % LOOSE.length];
        // -0.5 at the left edge of the screen, 0.5 at the right
        const at = Math.min(0.9, Math.max(-0.9, (card.offsetLeft + card.offsetWidth / 2 + x) / width - 0.5));
        if (Math.abs(at) < nearest) {
          nearest = Math.abs(at);
          active = projects[i].id;
        }
        // With reduced motion each card keeps one fixed tilt and only the row moves
        const swing = reduced.matches ? 0 : at;
        card.style.transform = `translate(${loose.x}%, ${loose.y + swing * swing * 8}%) rotate(${swing * 12 + loose.tilt}deg)`;
      }
      if (section.current.dataset.active !== active) section.current.dataset.active = active;
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
    };
  }, [projects]);

  // Tabbing to a card off the screen brings it into view
  const reveal = (card: HTMLElement) => {
    const { top, travel, distance, width } = measure();
    const x = Math.min(distance, Math.max(0, card.offsetLeft + card.offsetWidth / 2 - width / 2));
    scrollTo({ top: scrollY + top + (x / distance) * travel, behavior: "instant" });
  };

  return (
    <div ref={section} className="project-slide" style={{ "--count": projects.length } as React.CSSProperties}>
      <div className="project-stage">
        <ul ref={track} className="project-track">
          {projects.map((project, index) => (
            <li key={project.id} onFocus={(event) => { if (event.target.matches(":focus-visible")) reveal(event.currentTarget); }}>
              <Link href={`/${lang}/projects/${project.id}`} transitionTypes={["nav-forward"]} draggable={false} className="project-tile" data-tone={project.id}>
                <div className="project-tile-top" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}</span>
                    <span>↗</span>
                  </div>
                  <div className="project-tile-text">
                  <h3>{project.name[lang]}</h3>
                  <p>{project.highlight.value[lang]} {project.highlight.label[lang]}</p>
                  <p className="project-tile-tech">
                    {project.tech.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
                  </p>
                </div>
                <ViewTransition name={`project-image-${project.id}`} share="project-morph" default="none">
                  <div className="project-tile-image">
                    <Image src={project.image} alt="" fill draggable={false} sizes="(min-width: 901px) 480px, 80vw" />
                  </div>
                </ViewTransition>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

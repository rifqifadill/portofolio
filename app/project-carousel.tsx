"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, ViewTransition } from "react";
import type { Language, Project } from "./portfolio-data";

type Card = Pick<Project, "id" | "name" | "roleSummary" | "badge" | "highlight" | "image" | "tech">;

export function ProjectCarousel({ lang, projects }: { lang: Language; projects: Card[] }) {
  const id = lang === "id";
  const count = projects.length;
  const [{ index, previous }, setPosition] = useState({ index: 0, previous: 0 });
  const drag = useRef({ x: 0, moved: false });
  const active = projects[index];

  const go = (target: number) => setPosition((current) => ({ index: (target + count) % count, previous: current.index }));
  // Shortest way round the ring, from -(count / 2) + 1 to count / 2
  const offset = (card: number, center: number) => {
    const distance = (card - center + count) % count;
    return distance > count / 2 ? distance - count : distance;
  };

  return (
    <div data-active={active.id} role="group" aria-roledescription={id ? "korsel" : "carousel"} aria-label={id ? "Proyek" : "Projects"}>
      <div
        className="carousel-stage"
        onPointerDown={(event) => { drag.current = { x: event.clientX, moved: false }; }}
        onPointerUp={(event) => {
          const distance = event.clientX - drag.current.x;
          if (Math.abs(distance) < 45) return;
          drag.current.moved = true;
          go(index + (distance < 0 ? 1 : -1));
        }}
      >
        {projects.map((project, card) => {
          const position = offset(card, index);
          const jumped = Math.abs(position - offset(card, previous)) > count / 2;
          return (
            <Link
              key={project.id}
              href={`/${lang}/projects/${project.id}`}
              transitionTypes={["nav-forward"]}
              className="carousel-card"
              draggable={false}
              data-tone={project.id}
              data-far={Math.abs(position) > 2 || undefined}
              tabIndex={position === 0 ? undefined : -1}
              aria-hidden={position !== 0}
              style={{ "--at": position, "--away": Math.abs(position), transition: jumped ? "none" : undefined } as React.CSSProperties}
              onClick={(event) => {
                if (drag.current.moved || position !== 0) event.preventDefault();
                if (!drag.current.moved && position !== 0) go(card);
                drag.current.moved = false;
              }}
            >
              <ViewTransition name={`project-image-${project.id}`} share="project-morph" default="none">
                <span className="carousel-image">
                  <Image src={project.image} alt="" fill draggable={false} sizes="(min-width: 901px) 470px, 78vw" />
                </span>
              </ViewTransition>
              <span className="carousel-caption">
                <strong>{project.name[lang]}</strong>
                <span className="tag">{project.tech[0]}</span>
              </span>
            </Link>
          );
        })}
      </div>

      <div className="carousel-controls">
        <button type="button" className="button button-light" onClick={() => go(index - 1)}>{id ? "Sebelumnya" : "Previous"}</button>
        <div className="carousel-dots">
          {projects.map((project, card) => (
            <button key={project.id} type="button" aria-label={project.name[lang]} aria-current={card === index || undefined} onClick={() => go(card)} />
          ))}
        </div>
        <button type="button" className="button button-light" onClick={() => go(index + 1)}>{id ? "Berikutnya" : "Next"}</button>
      </div>

      <div className="carousel-detail" aria-live="polite">
        <div key={active.id}>
          <p className="carousel-figure"><strong>{active.highlight.value[lang]}</strong> {active.highlight.label[lang]}</p>
          <div>
            <h3>{active.name[lang]}</h3>
            <p>{active.roleSummary[lang]}</p>
            {!active.badge[lang].includes(active.highlight.label[lang]) && <p className="carousel-badge">{active.badge[lang]}</p>}
          </div>
          <Link href={`/${lang}/projects/${active.id}`} transitionTypes={["nav-forward"]} className="button button-dark">
            {id ? "Baca studi kasus" : "Read case study"} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProjectImage } from "./preview";
import type { Category, Language, Project } from "./portfolio-data";

type ProjectCard = Pick<Project, "id" | "name" | "roleSummary" | "title" | "category" | "badge" | "tagline" | "image" | "imageCaption" | "tech">;

export function ProjectIndex({ lang, projects }: { lang: Language; projects: ProjectCard[] }) {
  const id = lang === "id";
  const [showAll, setShowAll] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [canScroll, setCanScroll] = useState({ back: false, forward: false });
  const search = useRef<HTMLInputElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const categories = [
    { key: "all", label: id ? "Semua" : "All" },
    { key: "software_systems", label: id ? "Sistem & aplikasi" : "Systems & apps" },
    { key: "ai_data", label: "AI & Data" },
  ] as const;
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = projects.filter((project) => {
    const text = [project.title.id, project.title.en, project.tagline[lang], ...project.tech].join(" ").toLowerCase();
    return (category === "all" || project.category === category) && terms.every((term) => text.includes(term));
  });
  const visibleProjects = showAll ? filtered : projects.slice(0, 3);
  const visibleIds = visibleProjects.map((project) => project.id).join(",");

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;

    rail.scrollLeft = 0;
    const updateControls = () => {
      const back = rail.scrollLeft > 1;
      const forward = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1;
      setCanScroll((current) => current.back === back && current.forward === forward ? current : { back, forward });
    };

    const observer = new ResizeObserver(updateControls);
    observer.observe(rail);
    rail.addEventListener("scroll", updateControls, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updateControls);
    };
  }, [visibleIds]);

  function scrollProjects(direction: -1 | 1) {
    const rail = track.current;
    const first = rail?.children[0];
    const second = rail?.children[1];
    if (!rail || !first || !second) return;

    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * step, behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section id="projects" className="section-shell">
      <div className="section-heading project-heading">
        <h2>{id ? "Proyek pilihan" : "Selected work"}</h2>
        <div className="project-toolbar">
          <button
            type="button"
            className="pill-button"
            aria-expanded={showAll}
            aria-controls="project-directory-tools project-results"
            onClick={() => {
              setShowAll(!showAll);
              setQuery("");
              setCategory("all");
            }}
          >
            {showAll
              ? (id ? "Tampilkan pilihan" : "Show selected projects")
              : (id ? `Lihat semua ${projects.length} proyek` : `View all ${projects.length} projects`)}
            <span aria-hidden="true">{showAll ? "−" : "+"}</span>
          </button>
          {visibleProjects.length > 1 && (
            <div className="project-arrows" role="group" aria-label={id ? "Navigasi kartu proyek" : "Project card navigation"}>
              <button type="button" className="pill-button" aria-controls="project-results" aria-label={id ? "Proyek sebelumnya" : "Previous projects"} disabled={!canScroll.back} onClick={() => scrollProjects(-1)}>
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" className="pill-button" aria-controls="project-results" aria-label={id ? "Proyek berikutnya" : "Next projects"} disabled={!canScroll.forward} onClick={() => scrollProjects(1)}>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>
      <div id="project-directory-tools" hidden={!showAll}>
        <div className="project-filters">
          <div className="filter-buttons" role="group" aria-label={id ? "Kategori proyek" : "Project category"}>
            {categories.map(({ key, label }) => (
              <button key={key} type="button" className="pill-button" aria-pressed={key === category} onClick={() => setCategory(key)}>
                {label}
              </button>
            ))}
          </div>
          <label className="project-search">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4 4" />
            </svg>
            <span className="sr-only">{id ? "Cari proyek" : "Search projects"}</span>
            <input ref={search} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={id ? "Cari nama atau teknologi" : "Search name or technology"} />
          </label>
        </div>
        <p role="status" className="result-count">{id ? `${filtered.length} dari ${projects.length} proyek` : `${filtered.length} of ${projects.length} projects`}</p>
      </div>
      {visibleProjects.length ? (
        <div
          id="project-results"
          ref={track}
          className="project-track"
          data-expanded={showAll || undefined}
          role="region"
          aria-label={id ? "Kartu proyek" : "Project cards"}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
            event.preventDefault();
            scrollProjects(event.key === "ArrowRight" ? 1 : -1);
          }}
        >
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <ProjectImage project={project} lang={lang} />
              <div className="project-card-body">
                <h3>{project.name[lang]}</h3>
                <p className="project-context">{project.badge[lang]}</p>
                <p>{project.roleSummary[lang]}</p>
                <ul className="tech-list" aria-label={id ? "Teknologi" : "Technologies"}>
                  {project.tech.slice(0, 3).map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </div>
              <Link href={`/${lang}/projects/${project.id}`} transitionTypes={["nav-forward"]} className="project-link" aria-label={`${id ? "Baca studi kasus" : "Read case study"}: ${project.name[lang]}`}>
                <span>{id ? "Baca studi kasus" : "Read case study"}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div id="project-results" className="empty-projects">
          <p>{id ? "Tidak ada proyek yang cocok." : "No projects match your search."}</p>
          <button type="button" className="text-link" onClick={() => {
            setQuery("");
            setCategory("all");
            search.current?.focus();
          }}>{id ? "Hapus filter dan pencarian" : "Clear filters and search"}</button>
        </div>
      )}
    </section>
  );
}

export function CopyEmail({ address, lang }: { address: string; lang: Language }) {
  const id = lang === "id";
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button type="button" className="copy-email" onClick={async () => {
      try {
        await navigator.clipboard.writeText(address);
        setStatus(id ? "Email tersalin" : "Email copied");
      } catch {
        setStatus(id ? "Gagal menyalin email" : "Could not copy email");
      }
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus(""), 3000);
    }}>
      <span aria-live="polite"><span key={status} className={status ? "copy-status" : undefined}>{status || (id ? "Salin email" : "Copy email")}</span></span>
    </button>
  );
}

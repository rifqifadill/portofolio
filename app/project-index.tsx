"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProjectImage } from "./preview";
import type { Category, Language, Project } from "./portfolio-data";

type ProjectCard = Pick<Project, "id" | "name" | "title" | "category" | "badge" | "tagline" | "image" | "imageCaption" | "tech">;

export function ProjectIndex({ lang, projects }: { lang: Language; projects: ProjectCard[] }) {
  const id = lang === "id";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const search = useRef<HTMLInputElement>(null);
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

  return (
    <section id="projects" className="section-shell">
      <div className="section-heading">
        <h2>{id ? "Proyek pilihan" : "Selected work"}</h2>
        <p>{id ? "Aplikasi, simulasi, dan eksperimen data dari proyek kuliah dan hackathon." : "Applications, simulations, and data experiments from coursework and hackathons."}</p>
      </div>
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
      {filtered.length ? (
        <div className="project-grid">
          {filtered.map((project) => (
            <article key={project.id} className="project-card">
              <ProjectImage project={project} lang={lang} />
              <div className="project-card-body">
                <p className="project-context">{project.badge[lang]}</p>
                <h3><Link href={`/${lang}/projects/${project.id}`}>{project.name[lang]}</Link></h3>
                <p>{project.tagline[lang]}</p>
                <ul className="tech-list" aria-label={id ? "Teknologi" : "Technologies"}>
                  {project.tech.slice(0, 3).map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </div>
              <Link href={`/${lang}/projects/${project.id}`} className="project-link" aria-label={`${id ? "Baca studi kasus" : "Read case study"}: ${project.name[lang]}`}>
                <span>{id ? "Baca studi kasus" : "Read case study"}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-projects">
          <p>{id ? "Tidak ada proyek yang cocok." : "No projects match your search."}</p>
          <button type="button" className="text-link" onClick={() => {
            setQuery("");
            setCategory("all");
            search.current?.focus();
          }}>{id ? "Tampilkan semua proyek" : "Show all projects"}</button>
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
    <button type="button" className="button button-ghost" onClick={async () => {
      try {
        await navigator.clipboard.writeText(address);
        setStatus(id ? "Email tersalin" : "Email copied");
      } catch {
        setStatus(id ? "Gagal menyalin email" : "Could not copy email");
      }
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus(""), 3000);
    }}>
      <span aria-live="polite">{status || (id ? "Salin email" : "Copy email")}</span>
    </button>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { projectsData, type Language, type Project } from "../../../portfolio-data";
import { ProjectDocuments, ProjectImage } from "../../../preview";
import { SiteHeader } from "../../../site-header";

type Props = { params: Promise<{ locale: string; id: string }> };

export function generateStaticParams() {
  return ["id", "en"].flatMap((locale) => projectsData.map((project) => ({ locale, id: project.id })));
}

async function resolveCaseStudy(params: Props["params"]): Promise<{ lang: Language; project: Project }> {
  const { locale, id } = await params;
  const project = projectsData.find((candidate) => candidate.id === id);
  if (!project || (locale !== "id" && locale !== "en")) notFound();
  return { lang: locale, project };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, project } = await resolveCaseStudy(params);
  const url = `/${lang}/projects/${project.id}`;
  return {
    title: `${project.name[lang]} · Muhamad Rifqi`,
    description: project.description[lang],
    alternates: {
      canonical: url,
      languages: { id: `/id/projects/${project.id}`, en: `/en/projects/${project.id}` },
    },
    openGraph: {
      type: "article",
      title: project.title[lang],
      description: project.description[lang],
      locale: lang === "id" ? "id_ID" : "en_US",
      url,
      images: [{ url: project.image, alt: project.imageCaption[lang] }],
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { lang, project } = await resolveCaseStudy(params);
  const id = lang === "id";
  const details = project.documentation[lang];
  const allWork = id ? "/#projects" : "/en#projects";

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div lang={lang}>
        <a className="skip-link" href="#main-content">{id ? "Lewati ke konten" : "Skip to content"}</a>
        <SiteHeader lang={lang} projectId={project.id} />
        <main id="main-content" tabIndex={-1} className="case-study">
          <div className="case-hero" data-tone={project.id}><div className="site-shell">
          <Link href={allWork} transitionTypes={["nav-back"]} className="text-link"><span aria-hidden="true">←</span> {id ? "Semua proyek" : "All projects"}</Link>
          <div className="case-intro">
            <p className="eyebrow">{project.badge[lang]}</p>
            <h1>{project.name[lang]}</h1>
            <p className="case-tagline">{project.tagline[lang]}</p>
            <p className="case-description">{project.description[lang]}</p>
            <ul className="tech-list" aria-label={id ? "Teknologi" : "Technologies"}>
              {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </div>

          <figure className="case-figure">
            <ProjectImage project={project} lang={lang} wide />
            <figcaption>{project.imageCaption[lang]}</figcaption>
          </figure>
          </div></div>

          <div className="site-shell">
          <div className="case-content">
            <div className="case-main">
              <section>
                <h2>{id ? "Kontribusi saya" : "My contribution"}</h2>
                <p>{details.contribution}</p>
              </section>
              <section>
                <h2>{id ? "Cara kerja & arsitektur" : "How it works"}</h2>
                <p>{details.architecture}</p>
              </section>
              <section>
                <h2>{id ? "Tantangan" : "Challenges"}</h2>
                <ul>{details.keyChallenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul>
              </section>
              <section>
                <h2>{id ? "Hasil proyek" : "Deliverables"}</h2>
                <ul>{details.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}</ul>
              </section>
            </div>
            <aside className="case-aside">
              {details.metrics && (
                <section className="case-highlight">
                  <h2>{id ? "Sorotan" : "Highlight"}</h2>
                  <p>{details.metrics}</p>
                </section>
              )}
              <section>
                <h2>{project.docs.length > 0 ? (id ? "Dokumen proyek" : "Project documents") : (id ? "Kode sumber" : "Source code")}</h2>
                {project.docs.length > 0 && <ProjectDocuments documents={project.docs} lang={lang} />}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="text-link">
                    {id ? "Lihat kode di GitHub" : "View the code on GitHub"} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </section>
            </aside>
          </div>
          <footer className="site-footer">
            <span>Muhamad Rifqi Fadil Itsnain</span>
            <Link href={allWork} transitionTypes={["nav-back"]} className="text-link">{id ? "Lihat proyek lain" : "Explore other projects"} <span aria-hidden="true">↗</span></Link>
          </footer>
          </div>
        </main>
      </div>
    </ViewTransition>
  );
}

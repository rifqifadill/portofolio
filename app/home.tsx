import { Fragment, ViewTransition } from "react";
import { DotField } from "./dot-field";
import { CopyEmail, ProjectIndex } from "./project-index";
import { projectsData, skillGroups, SOCIAL_LINKS, type Language } from "./portfolio-data";
import { SiteHeader } from "./site-header";

const projects = [
  ...projectsData.filter((project) => project.id === "lapak-ui"),
  ...projectsData.filter((project) => project.id !== "lapak-ui"),
].map(({ id, name, roleSummary, title, category, badge, tagline, image, imageCaption, tech }) => ({
  id, name, roleSummary, title, category, badge, tagline, image, imageCaption, tech,
}));

export function Home({ lang }: { lang: Language }) {
  const id = lang === "id";
  const address = SOCIAL_LINKS.email.slice("mailto:".length);

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div lang={lang}>
        <a className="skip-link" href="#main-content">{id ? "Lewati ke konten" : "Skip to content"}</a>
        <SiteHeader lang={lang} />
        <main id="main-content" tabIndex={-1} className="site-shell">
          <section id="hero" className="home-hero">
            <DotField />
            <div className="hero-intro">
              <h1>
                {"Muhamad Rifqi Fadil Itsnain".split(" ").map((word, index) => (
                  <Fragment key={word}>
                    {index > 0 && " "}
                    <span className="name-word"><span style={{ animationDelay: `${index * 80}ms` }}>{word}</span></span>
                  </Fragment>
                ))}
              </h1>
              <p className="hero-role">{id ? "Mahasiswa Teknik Komputer di Universitas Indonesia" : "Computer Engineering student at Universitas Indonesia"}</p>
              <p className="hero-summary">
                {id
                  ? "Saya tertarik pada pengembangan perangkat lunak dan pengolahan data. Saya senang memahami cara aplikasi bekerja, dari antarmuka yang digunakan orang hingga bagaimana data diolah di baliknya."
                  : "I’m interested in software development and data. I enjoy understanding how applications work, from the interfaces people use to how data is processed behind the scenes."}
              </p>
            </div>

            <aside id="contact" className="quick-contact" aria-labelledby="contact-heading">
              <h2 id="contact-heading">{id ? "Kontak" : "Contact"}</h2>
              <a href={SOCIAL_LINKS.email} className="contact-email">{address} <span aria-hidden="true">↗</span></a>
              <p className="availability">{id ? "Terbuka untuk magang" : "Open to internships"}</p>
              <div className="contact-actions">
                <CopyEmail address={address} lang={lang} />
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              </div>
              <a href={SOCIAL_LINKS.cvRequest} className="button button-primary contact-cv">{id ? "Minta CV via email" : "Request CV by email"} <span aria-hidden="true">↗</span></a>
            </aside>
          </section>

          <section id="experience" className="section-shell">
            <div className="section-heading"><h2>{id ? "Pengalaman & pendidikan" : "Experience & education"}</h2></div>
            <ol className="experience-list">
              <li>
                <p className="experience-date">2024 – {id ? "sekarang" : "present"}</p>
                <div>
                  <h3>Universitas Indonesia</h3>
                  <p className="experience-role">{id ? "S1 Teknik Komputer · Fakultas Teknik" : "Computer Engineering undergraduate · Faculty of Engineering"}</p>
                  <p>{id ? "IPK 3,60 / 4,00 · Depok" : "GPA 3.60 / 4.00 · Depok"}</p>
                </div>
              </li>
              <li>
                <p className="experience-date">2025</p>
                <div>
                  <h3>Ikatan Mahasiswa Elektro (IME FTUI)</h3>
                  <p className="experience-role">{id ? "Bendahara Bidang RETRO" : "RETRO Division Treasurer"}</p>
                  <p>{id ? "Menyusun anggaran kegiatan, mencatat arus kas, dan menyiapkan laporan keuangan bidang." : "Planned event budgets, tracked cash flow, and prepared financial reports for the division."}</p>
                </div>
              </li>
            </ol>
          </section>

          <ProjectIndex lang={lang} projects={projects} />

          <section id="about" className="section-shell skills-overview">
            <h2 id="capabilities">{id ? "Keahlian teknis" : "Technical skills"}</h2>
            <ul className="tech-list" aria-label={id ? "Teknologi utama" : "Core technologies"}>
              {["TypeScript", "React", "Next.js", "Python", "PostgreSQL", "Java"].map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
            <details className="skills">
              <summary>{id ? "Lihat semua keahlian" : "View all skills"}</summary>
              <dl>
                {skillGroups.map((group) => (
                  <div key={group.title.en} className="skill-row">
                    <dt>{group.title[lang]}</dt>
                    <dd>{group.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </section>
        </main>
        <footer className="site-shell site-footer">
          <span>Muhamad Rifqi Fadil Itsnain</span>
          <div className="footer-links">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
            <a href={`tel:${SOCIAL_LINKS.phone.replaceAll(/[^+\d]/g, "")}`}>{SOCIAL_LINKS.phone}</a>
          </div>
          <a href="#hero">{id ? "Kembali ke atas" : "Back to top"} <span aria-hidden="true">↑</span></a>
        </footer>
      </div>
    </ViewTransition>
  );
}

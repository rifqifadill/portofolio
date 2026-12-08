import Image from "next/image";
import Link from "next/link";
import { CopyEmail, ProjectIndex } from "./project-index";
import { projectsData, skillGroups, SOCIAL_LINKS, type Language } from "./portfolio-data";
import { SiteHeader } from "./site-header";

const projects = [
  ...projectsData.filter((project) => project.id === "lapak-ui"),
  ...projectsData.filter((project) => project.id !== "lapak-ui"),
].map(({ id, name, title, category, badge, tagline, image, imageCaption, tech }) => ({
  id, name, title, category, badge, tagline, image, imageCaption, tech,
}));
const featured = projectsData.find((project) => project.id === "katup")!;

export function Home({ lang }: { lang: Language }) {
  const id = lang === "id";
  const address = SOCIAL_LINKS.email.slice("mailto:".length);

  return (
    <div lang={lang}>
      <a className="skip-link" href="#main-content">{id ? "Lewati ke konten" : "Skip to content"}</a>
      <SiteHeader lang={lang} />
      <main id="main-content" tabIndex={-1} className="site-shell">
        <section id="hero" className="home-hero">
          <div className="hero-intro">
            <p className="eyebrow">{id ? "Teknik Komputer · Universitas Indonesia" : "Computer Engineering · Universitas Indonesia"}</p>
            <h1>Muhamad Rifqi<br /><em>Fadil Itsnain</em></h1>
            <p className="hero-summary">
              {id
                ? "Saya mengembangkan aplikasi web, mengolah data, dan menguji ide lewat simulasi. Dari marketplace kampus hingga sistem pengatur lalu lintas."
                : "I build web applications, work with data, and test ideas through simulation. My projects range from a campus marketplace to an adaptive traffic system."}
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">{id ? "Jelajahi proyek" : "Explore projects"} <span aria-hidden="true">↓</span></a>
              <a href={SOCIAL_LINKS.cvRequest} className="text-link">{id ? "Minta CV" : "Request CV"} <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <Link href={`/${lang}/projects/${featured.id}`} className="featured-project">
            <div className="featured-top"><span>{id ? "Studi kasus" : "Case study"}</span><span>SUMO / Python TraCI</span></div>
            <div className="featured-image">
              <Image src={featured.image} alt={featured.imageCaption[lang]} fill preload sizes="(min-width: 1200px) 485px, (min-width: 900px) 42vw, 90vw" className="object-contain" />
            </div>
            <div className="featured-caption">
              <div><strong>KATUP</strong><p>{id ? "Simulasi lalu lintas adaptif" : "Adaptive traffic simulation"}</p></div>
              <span aria-hidden="true" className="featured-arrow">↗</span>
            </div>
          </Link>

          <div className="hero-meta">
            <span className="availability">{id ? "Terbuka untuk magang" : "Open to internships"}</span>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <ProjectIndex lang={lang} projects={projects} />

        <section id="experience" className="section-shell">
          <div className="section-heading"><h2>{id ? "Pengalaman & pendidikan" : "Experience & education"}</h2></div>
          <div className="experience-grid">
            <div className="education">
              <h3>Universitas Indonesia</h3>
              <p>{id ? "S1 Teknik Komputer · Fakultas Teknik" : "Computer Engineering undergraduate · Faculty of Engineering"}</p>
              <p>2024 – {id ? "sekarang" : "present"} · Depok</p>
              <p className="education-gpa"><strong>{id ? "3,60 / 4,00" : "3.60 / 4.00"}</strong> {id ? "IPK" : "GPA"}</p>
            </div>
            <ol className="experience-list">
              <li>
                <p className="eyebrow">2025</p>
                <h3>Ikatan Mahasiswa Elektro (IME FTUI)</h3>
                <p className="experience-role">{id ? "Bendahara Bidang RETRO" : "RETRO Division Treasurer"}</p>
                <p>{id ? "Menyusun anggaran kegiatan, mencatat arus kas, dan menyiapkan laporan keuangan bidang." : "Planned event budgets, tracked cash flow, and prepared financial reports for the division."}</p>
              </li>
              <li>
                <p className="eyebrow">{id ? "Februari 2025" : "February 2025"}</p>
                <h3>Pelepasan Sarjana Baru (PSB FTUI)</h3>
                <p className="experience-role">{id ? "Divisi Keselamatan & Keamanan" : "Safety & Security Division"}</p>
                <p>{id ? "Menyiapkan jalur evakuasi dan membantu mengatur arus lebih dari 500 wisudawan dan tamu." : "Prepared evacuation routes and helped manage the flow of more than 500 graduates and guests."}</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="about" className="section-shell about-layout">
          <div>
            <h2>{id ? "Tentang saya" : "About me"}</h2>
            <p>{id
              ? "Kuliah Teknik Komputer mengenalkan saya pada prosesor, memori, dan cara program berjalan. Dasar itu saya pakai saat membangun aplikasi web, merancang simulasi, dan mengolah data."
              : "Computer Engineering taught me how processors, memory, and programs work. I draw on that background when building web applications, designing simulations, and processing data."}</p>
          </div>
          <div id="capabilities" className="skills">
            <h3>{id ? "Teknologi yang saya gunakan" : "Technologies I use"}</h3>
            <dl>
              {skillGroups.map((group) => (
                <div key={group.title.en} className="skill-row">
                  <dt>{group.title[lang]}</dt>
                  <dd>{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className="contact-panel">
          <div>
            <p className="eyebrow">{id ? "Kontak" : "Contact"}</p>
            <h2>{id ? "Mari ngobrol." : "Let’s talk."}</h2>
            <p>{id
              ? "Saya terbuka untuk magang di bidang software atau data engineering, serta kolaborasi proyek."
              : "I’m open to software or data engineering internships and project collaborations."}</p>
          </div>
          <div className="contact-links">
            <a href={SOCIAL_LINKS.email} className="contact-email">{address} <span aria-hidden="true">↗</span></a>
            <div className="contact-actions">
              <CopyEmail address={address} lang={lang} />
              <a href={SOCIAL_LINKS.cvRequest} className="button button-ghost">{id ? "Minta CV" : "Request CV"}</a>
            </div>
            <div className="contact-socials">
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href={`tel:${SOCIAL_LINKS.phone.replaceAll(/[^+\d]/g, "")}`}>{SOCIAL_LINKS.phone}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-shell site-footer">
        <span>Muhamad Rifqi Fadil Itsnain</span>
        <a href="#hero">{id ? "Kembali ke atas" : "Back to top"} <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}

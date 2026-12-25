import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { CopyEmail } from "./copy-email";
import { projectsData, SOCIAL_LINKS, type Language } from "./portfolio-data";
import { ProjectSlide } from "./project-slide";
import { RevealText } from "./reveal-text";
import { SiteHeader } from "./site-header";
import { SkillPanels } from "./skill-panels";

const order = ["healthauth", "fraud-detection", "lapak-ui", "ftannounce", "dad-pricing", "katup", "survival-game", "big-data"];
const projects = [...projectsData]
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  .map(({ id, name, highlight, image, tech }) => ({ id, name, highlight, image, tech }));

const PHOTO = { width: 760, height: 1041 };
const STRIP = ["TypeScript", "Next.js", "React", "FastAPI", "Spring Boot", "PostgreSQL", "Redis", "Scikit-Learn", "Hadoop", "Docker"];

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
        <main id="main-content" tabIndex={-1}>
          <section id="hero" className="home-hero">
            <div className="site-shell hero-stage">
              <p className="hero-award">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4ZM7 5.5H4a3.5 3.5 0 0 0 3.4 4M17 5.5h3a3.5 3.5 0 0 1-3.4 4M12 14v3.5M8.5 20h7" strokeLinecap="round" /></svg>
                {id ? "Finalis Hackathon TechnoScape 2025" : "TechnoScape Hackathon 2025 finalist"}
              </p>
              <h1>
                <span className="hero-line"><span>{id ? "Halo, saya Rifqi" : "Hi, I’m Rifqi"}</span></span>{" "}
                <span className="hero-line serif"><span>{id ? "Teknik Komputer" : "Computer Engineering"}</span></span>
              </h1>
              <Image className="hero-photo" src="/rifqi-fadil.png" alt={id ? "Foto Muhamad Rifqi Fadil Itsnain" : "Portrait of Muhamad Rifqi Fadil Itsnain"} width={PHOTO.width} height={PHOTO.height} sizes="(min-width: 901px) 460px, 70vw" priority />
              <p className="hero-status"><span aria-hidden="true" />{id ? "Terbuka untuk magang" : "Open to internships"}</p>
              <div className="hero-about">
                <p>
                  {id
                    ? "Muhamad Rifqi Fadil Itsnain, mahasiswa Universitas Indonesia yang membangun aplikasi dan mengolah data."
                    : "Muhamad Rifqi Fadil Itsnain, a Universitas Indonesia student who builds applications and works with data."}
                </p>
                <div>
                  <a href="#contact" className="button button-dark">{id ? "Hubungi saya" : "Get in touch"}</a>
                  <a href={SOCIAL_LINKS.cvRequest} className="button button-light">{id ? "Minta CV" : "Request CV"} <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </div>
            <div className="tech-strip" aria-hidden="true">
              <p>{[...STRIP, ...STRIP].map((item, index) => <span key={index}>{item}</span>)}</p>
            </div>
          </section>

          <section className="site-shell hello">
            <p className="serif kicker">{id ? "Halo!" : "Hello!"}</p>
            <h2 className="statement scroll-reveal">
              <RevealText>
                {id
                  ? "Saya tertarik pada pengembangan perangkat lunak dan data, dari antarmuka yang digunakan orang hingga bagaimana data diolah di baliknya."
                  : "I’m interested in software development and data, from the interfaces people use to how data is processed behind the scenes."}
              </RevealText>
            </h2>
            <ul className="chips" aria-label={id ? "Teknologi utama" : "Core technologies"}>
              {["TypeScript", "React", "Next.js", "Python", "PostgreSQL", "Java"].map((item) => <li key={item}><span>{item}</span></li>)}
            </ul>
          </section>

          <section className="site-shell process">
            <p className="serif kicker">{id ? "Cara kerja" : "Process"}</p>
            <h2 className="section-title">{id ? "Dari masalah sampai teruji" : "From problem to tested result"}</h2>
            <ol>
              {(id
                ? [["Pahami", "Mempelajari masalah, lalu merancang arsitektur dan basis data."], ["Bangun", "Mengerjakan antarmuka, API, dan pengolahan data."], ["Uji", "Mengukur hasil lewat simulasi, evaluasi model, dan pengujian."]]
                : [["Understand", "Study the problem, then design the architecture and database."], ["Build", "Work on the interface, the API, and the data processing."], ["Test", "Measure results through simulation, model evaluation, and testing."]]
              ).map(([title, text], index) => (
                <li key={title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
              <svg aria-hidden="true" className="process-line line-one" viewBox="0 0 120 70" fill="none"><path pathLength="1" d="M8 60C14 22 52 4 104 12" /><circle cx="8" cy="60" r="5" /><circle cx="106" cy="12" r="5" /></svg>
              <svg aria-hidden="true" className="process-line line-two" viewBox="0 0 120 70" fill="none"><path pathLength="1" d="M8 16C40 14 74 10 70 32C66 52 42 44 50 28C60 8 104 16 108 56" /><circle cx="8" cy="16" r="5" /><circle cx="108" cy="58" r="5" /></svg>
            </ol>
          </section>

          <section id="projects" className="projects-band">
            <div className="projects-glow" aria-hidden="true" />
            <div className="site-shell projects-intro">
              <p className="serif kicker">{id ? "Proyek" : "Projects"}</p>
              <h2 className="section-title">{id ? "Karya pilihan" : "Selected works"}</h2>
              <p>
                {id
                  ? "Delapan proyek kuliah dan hackathon, dari aplikasi web dan game sampai machine learning dan data besar."
                  : "Eight course and hackathon projects, from web apps and a game to machine learning and big data."}
              </p>
            </div>
            <ProjectSlide lang={lang} projects={projects} />
          </section>

          <section id="about" className="site-shell section-shell">
            <p className="serif kicker">{id ? "Keahlian" : "Skills"}</p>
            <h2 className="section-title">{id ? "Yang biasa saya pakai" : "What I work with"}</h2>
            <SkillPanels lang={lang} />
          </section>

          <section id="experience" className="site-shell section-shell experience">
            <p className="serif kicker">{id ? "Perjalanan" : "Background"}</p>
            <h2 className="section-title">{id ? "Pengalaman & pendidikan" : "Experience & education"}</h2>
            <div className="experience-grid">
              <article className="experience-card experience-campus">
                <div>
                  <p className="tag">2024 – {id ? "sekarang" : "present"}</p>
                  <h3>Universitas Indonesia</h3>
                  <p className="serif experience-role">{id ? "S1 Teknik Komputer" : "Computer Engineering"}</p>
                  <p className="experience-note">{id ? "Fakultas Teknik, Depok" : "Undergraduate, Faculty of Engineering, Depok"}</p>
                </div>
                <div className="gpa">
                  <svg aria-hidden="true" viewBox="-100 -100 200 200">
                    {/* 40 dots for a 4.00 scale, 36 lit for 3.60 */}
                    {Array.from({ length: 40 }, (_, dot) => (
                      <circle key={dot} cy="-92" r="4.2" transform={`rotate(${dot * 9})`} className={dot < 36 ? "gpa-lit" : undefined} style={{ "--dot": dot } as React.CSSProperties} />
                    ))}
                  </svg>
                  <p><strong className="serif">{id ? "3,60" : "3.60"}</strong> {id ? "IPK dari 4,00" : "GPA out of 4.00"}</p>
                </div>
              </article>
              <article className="experience-card experience-org">
                <p className="tag">2025</p>
                <h3>Ikatan Mahasiswa Elektro (IME FTUI)</h3>
                <p className="serif experience-role">{id ? "Bendahara Bidang RETRO" : "RETRO Division Treasurer"}</p>
                <ul>
                  <li>{id ? "Menyusun anggaran kegiatan" : "Planned event budgets"}</li>
                  <li>{id ? "Mencatat arus kas" : "Tracked cash flow"}</li>
                  <li>{id ? "Menyiapkan laporan keuangan bidang" : "Prepared the division’s financial reports"}</li>
                </ul>
              </article>
              <article className="experience-card experience-award">
                <div>
                  <p className="tag">2025</p>
                  <h3>TechnoScape Hackathon</h3>
                  <p className="serif experience-role">{id ? "Finalis nasional" : "National finalist"}</p>
                  <p className="experience-note">
                    {id
                      ? "Bersama tim Fantastic Four membuat HealthAuth, platform AI untuk mencari SOP medis dan memprediksi risiko kelelahan tenaga kesehatan."
                      : "Built HealthAuth with team Fantastic Four, an AI platform that searches medical procedures and predicts burnout risk among health workers."}
                  </p>
                  <Link href={`/${lang}/projects/healthauth`} transitionTypes={["nav-forward"]} className="button button-light">
                    {id ? "Lihat HealthAuth" : "See HealthAuth"} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="experience-shot">
                  <Image src="/projects/healthauth-home.png" alt="" fill sizes="(min-width: 901px) 620px, 90vw" />
                </div>
              </article>
            </div>
          </section>

          <section id="contact" className="contact-band">
            <div className="site-shell">
              <div className="contact-top">
                <h2>
                  {id ? "Terbuka untuk" : "Open to"} <span className="serif">{id ? "kesempatan magang." : "internships."}</span>
                </h2>
                <div className="contact-actions">
                  <a href={SOCIAL_LINKS.cvRequest} className="button button-light"><span className="contact-dot" aria-hidden="true" />{id ? "Minta CV" : "Request CV"} <span aria-hidden="true">→</span></a>
                  <CopyEmail address={address} lang={lang} />
                </div>
              </div>
              <footer>
                <div className="contact-columns">
                  <div>
                    <h3>{id ? "Halaman" : "Pages"}</h3>
                    <a href="#projects">{id ? "Proyek" : "Projects"}</a>
                    <a href="#about">{id ? "Keahlian" : "Skills"}</a>
                    <a href="#experience">{id ? "Pengalaman" : "Experience"}</a>
                  </div>
                  <div>
                    <h3>{id ? "Proyek" : "Projects"}</h3>
                    {projects.slice(0, 5).map((project) => (
                      <Link key={project.id} href={`/${lang}/projects/${project.id}`} transitionTypes={["nav-forward"]}>{project.name[lang]}</Link>
                    ))}
                  </div>
                  <div>
                    <h3>{id ? "Tautan" : "Links"}</h3>
                    <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                    <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
                    <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
                  </div>
                  <div className="contact-direct">
                    <h3>{id ? "Kontak" : "Contact"}</h3>
                    <a href={SOCIAL_LINKS.email}>{address}</a>
                    <a href={`tel:${SOCIAL_LINKS.phone.replaceAll(/[^+\d]/g, "")}`}>{SOCIAL_LINKS.phone}</a>
                    <p>Universitas Indonesia<br />Depok, Indonesia</p>
                  </div>
                </div>
                <div className="contact-end">
                  <p className="wordmark">Rifqi Fadil</p>
                  <p>© 2026 Muhamad Rifqi Fadil Itsnain</p>
                  <a href="#hero">{id ? "Kembali ke atas" : "Back to top"} <span aria-hidden="true">↑</span></a>
                </div>
              </footer>
            </div>
          </section>
        </main>
      </div>
    </ViewTransition>
  );
}

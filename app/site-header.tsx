import Image from "next/image";
import Link from "next/link";
import { SectionNav } from "./section-nav";
import { SOCIAL_LINKS, type Language } from "./portfolio-data";

export function SiteHeader({ lang, projectId }: { lang: Language; projectId?: string }) {
  const id = lang === "id";
  const home = id ? "/" : "/en";
  const alternate = projectId ? `/${id ? "en" : "id"}/projects/${projectId}` : id ? "/en" : "/";
  const section = (hash: string) => projectId ? `${home}#${hash}` : `#${hash}`;

  return (
    <header className="site-header" lang={lang}>
      <div className="site-shell header-inner">
        <Link href={home} className="wordmark">
          <Image src="/logo.svg" alt="" width={32} height={32} unoptimized />
          <span className="name-full">Muhamad Rifqi Fadil Itsnain</span>
          <span className="name-short">Rifqi Fadil</span>
        </Link>
        <SectionNav
          label={id ? "Navigasi utama" : "Main navigation"}
          links={[
            { hash: "projects", href: section("projects"), label: id ? "Proyek" : "Projects" },
            { hash: "experience", href: section("experience"), label: id ? "Pengalaman" : "Experience", className: "desktop-nav" },
            { hash: "contact", href: section("contact"), label: id ? "Kontak" : "Contact", className: "contact-nav" },
          ]}
        />
        <div className="header-actions">
          <a href={SOCIAL_LINKS.cvRequest} className="header-cv desktop-nav">{id ? "Minta CV" : "Request CV"} <span aria-hidden="true">↗</span></a>
          <Link href={alternate} hrefLang={id ? "en" : "id"} lang={id ? "en" : "id"} className="language-link" aria-label={id ? "Switch to English" : "Ganti ke Bahasa Indonesia"}>{id ? "EN" : "ID"}</Link>
        </div>
      </div>
    </header>
  );
}

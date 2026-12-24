"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState, ViewTransition, type ReactNode } from "react";
import type { Language, Project, ProjectDocumentFile } from "./portfolio-data";

function PreviewDialog({ children, lang, title, onClose }: {
  children: ReactNode;
  lang: Language;
  title: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="preview-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="preview-panel">
        <div className="preview-header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="icon-button" aria-label={lang === "id" ? "Tutup pratinjau" : "Close preview"} onClick={onClose}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function ProjectImage({ project, lang, wide = false }: {
  project: Pick<Project, "id" | "image" | "imageCaption">;
  lang: Language;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const caption = project.imageCaption[lang];

  return (
    <>
      <ViewTransition name={`project-image-${project.id}`} share="project-morph" default="none">
      <button
        type="button"
        className={wide ? "project-image project-image-wide" : "project-image"}
        aria-label={(lang === "id" ? "Perbesar gambar: " : "Enlarge image: ") + caption}
        onClick={() => setOpen(true)}
      >
        <Image
          src={project.image}
          alt={caption}
          fill
          sizes={wide ? "(min-width: 1200px) 1100px, 95vw" : "(min-width: 1240px) 420px, (min-width: 901px) 35vw, (min-width: 701px) 43vw, (min-width: 541px) 68vw, 86vw"}
          className="object-contain"
        />
        <span aria-hidden="true" className="image-expand">⤢</span>
      </button>
      </ViewTransition>
      {open && (
        <PreviewDialog lang={lang} title={caption} onClose={() => setOpen(false)}>
          <div className="preview-image">
            <Image src={project.image} alt={caption} fill unoptimized className="object-contain" />
          </div>
        </PreviewDialog>
      )}
    </>
  );
}

export function ProjectDocuments({ documents, lang }: { documents: ProjectDocumentFile[]; lang: Language }) {
  const [active, setActive] = useState<ProjectDocumentFile | null>(null);
  return (
    <>
      <ul className="document-list">
        {documents.map((doc) => (
          <li key={doc.url}>
            <div>
              <strong>{doc.label[lang]}</strong>
              <p>{doc.meta[lang]}</p>
            </div>
            <div className="document-actions">
              <button type="button" className="pill-button" onClick={() => setActive(doc)}>
                {lang === "id" ? "Pratinjau" : "Preview"}
              </button>
              <a href={doc.url} target="_blank" rel="noreferrer" className="text-link">
                {lang === "id" ? "Buka PDF" : "Open PDF"} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
      {active && (
        <PreviewDialog lang={lang} title={active.label[lang]} onClose={() => setActive(null)}>
          <div className="pdf-toolbar">
            <a href={active.url} target="_blank" rel="noreferrer" className="text-link">
              {lang === "id" ? "Buka PDF di tab baru" : "Open PDF in a new tab"} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <iframe src={active.url + "#view=FitH"} title={active.label[lang]} className="pdf-frame" />
        </PreviewDialog>
      )}
    </>
  );
}

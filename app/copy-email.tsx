"use client";

import { useEffect, useRef, useState } from "react";
import type { Language } from "./portfolio-data";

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
      <span aria-live="polite"><span key={status} className={status ? "copy-status" : undefined}>{status || (id ? "Salin email" : "Copy email")}</span></span>
    </button>
  );
}

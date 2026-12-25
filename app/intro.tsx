"use client";

import { useEffect } from "react";
import { Logo } from "./logo";

/** Short opening on a full page load. CSS runs it, so it never waits for JavaScript. */
export function Intro() {
  useEffect(() => {
    // Later visits to the home page within the site start without the wait
    const timer = setTimeout(() => document.documentElement.style.setProperty("--intro", "0s"), 3500);
    return () => clearTimeout(timer);
  }, []);
  return <div className="intro" aria-hidden="true"><Logo size={112} /></div>;
}

"use client";

import { useEffect, useRef } from "react";

/** Loads GSAP and Lenis after the page is shown; returns a function that undoes everything. */
async function start(signal: AbortSignal, label: HTMLElement | null) {
  const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
    import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"), import("lenis"),
  ]);
  await document.fonts.ready;
  if (signal.aborted) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // Wheel scrolling glides; touch and keyboard stay native
  const lenis = new Lenis({ lerp: 0.1, prevent: (node) => node.nodeName === "DIALOG" });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);

  const context = gsap.context(() => {
    // Headline lines drift apart while the hero leaves
    gsap.utils.toArray<HTMLElement>(".hero-line").forEach((line, index) => {
      gsap.to(line, { xPercent: index ? 16 : -16, ease: "none", scrollTrigger: { trigger: ".hero-stage", start: "top top", end: "bottom top", scrub: true } });
    });

    // The portrait comes closer at the same time
    if (document.querySelector(".hero-stage")) {
      gsap.fromTo(".hero-stage", { "--leave": 0 }, { "--leave": 1, ease: "none", scrollTrigger: { trigger: ".hero-stage", start: "top top", end: "bottom top", scrub: 0.5 } });
    }

    // Section titles flip up letter by letter
    gsap.utils.toArray<HTMLElement>(".section-title, .contact-top h2").forEach((title) => {
      if (title.getBoundingClientRect().top < innerHeight) return; // already being read
      SplitText.create(title, {
        type: "words,chars",
        onSplit: (split) => gsap.from(split.chars, {
          yPercent: 60, rotationX: -95, opacity: 0, transformPerspective: 600, transformOrigin: "50% 100%", duration: 0.9, ease: "power3.out", stagger: { amount: 0.45 }, // same length for short and long titles
          scrollTrigger: { trigger: title.closest(".contact-band") ?? title, start: "top 86%", once: true },
        }),
      });
    });

    // The page lifts off the contact section like a sheet
    const band = document.querySelector<HTMLElement>(".contact-band");
    if (band) {
      const distance = () => Math.min(band.offsetHeight, innerHeight * 0.9);
      gsap.fromTo(band.firstElementChild, { y: () => distance() * -0.45 }, {
        y: 0, ease: "none",
        scrollTrigger: { trigger: band, start: "top bottom", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
      });
    }
  });

  // Opening a skill panel changes the page height
  let height = document.body.offsetHeight;
  const settle = gsap.delayedCall(0.3, () => ScrollTrigger.refresh()).pause();
  const resize = new ResizeObserver(() => {
    if (document.body.offsetHeight === height) return;
    height = document.body.offsetHeight;
    settle.restart(true);
  });
  resize.observe(document.body);

  // A label follows the mouse over project cards
  const labelX = label && gsap.quickTo(label, "x", { duration: 0.5, ease: "power3" });
  const labelY = label && gsap.quickTo(label, "y", { duration: 0.5, ease: "power3" });
  let tile: HTMLElement | null = null;
  const enter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const next = (event.target as Element).closest<HTMLElement>(".project-tile");
    if (next === tile) return;
    if (tile) delete tile.dataset.lean;
    tile = next;
    if (tile) tile.dataset.lean = "";
    label?.toggleAttribute("data-on", !!tile);
  };
  addEventListener("pointerover", enter, { passive: true });

  // The portrait, cards, and buttons lean towards a mouse
  const photo = document.querySelector<HTMLElement>(".hero-photo");
  let pulled: HTMLElement | null = null;
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (photo && scrollY < innerHeight) photo.style.translate = `${(event.clientX / innerWidth - 0.5) * 26}px 0`;
    labelX?.(event.clientX);
    labelY?.(event.clientY);
    if (tile) {
      const box = tile.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
      tile.style.setProperty("--lean-x", `${(0.5 - y) * 13}deg`);
      tile.style.setProperty("--lean-y", `${(x - 0.5) * 13}deg`);
      tile.style.setProperty("--light", `${x * 100}% ${y * 100}%`);
    }
    const button = (event.target as Element).closest<HTMLElement>(".button, .header-cv");
    if (pulled && pulled !== button) pulled.style.translate = "";
    pulled = button;
    if (!button) return;
    const box = button.getBoundingClientRect();
    const pull = (at: number, from: number, size: number) => Math.max(-6, Math.min(6, (at - from - size / 2) * 0.16));
    button.style.translate = `${pull(event.clientX, box.left, box.width)}px ${pull(event.clientY, box.top, box.height)}px`;
  };
  addEventListener("pointermove", move, { passive: true });

  return () => {
    removeEventListener("pointermove", move);
    removeEventListener("pointerover", enter);
    if (tile) delete tile.dataset.lean;
    label?.removeAttribute("data-on");
    if (label) gsap.killTweensOf(label);
    if (photo) photo.style.translate = "";
    if (pulled) pulled.style.translate = "";
    resize.disconnect();
    settle.kill();
    context.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

/** Scroll and pointer motion for a page. Does nothing when the visitor asks for reduced motion. */
export function Motion({ cursor }: { cursor?: string }) {
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const allowed = matchMedia("(prefers-reduced-motion: no-preference)");
    let stop = () => {};
    const run = () => {
      stop();
      stop = () => {};
      if (!allowed.matches) return;
      const controller = new AbortController();
      let undo: (() => void) | undefined;
      stop = () => { controller.abort(); undo?.(); };
      // Without the libraries the page still works, only calmer
      start(controller.signal, label.current).then((result) => { undo = result; }, () => {});
    };
    run();
    allowed.addEventListener("change", run);
    return () => {
      allowed.removeEventListener("change", run);
      stop();
    };
  }, []);
  return cursor ? <span ref={label} className="cursor-label" aria-hidden="true"><span>{cursor}</span></span> : null;
}

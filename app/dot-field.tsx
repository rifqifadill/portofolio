"use client";

import { useEffect, useRef } from "react";

const SPACING = 18;
const REACH = 70;
const RIPPLE_MS = 1900;

/** Dot pattern behind the hero. It ripples once on load, then only moves near the pointer. */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const area = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !area || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, target: 0 };
    let width = 0;
    let height = 0;
    let ripple = motion.matches ? 1 : 0;
    let last = 0;
    let frame = 0;

    function draw() {
      context!.clearRect(0, 0, width, height);
      context!.fillStyle = "#1e4fb7";
      const originX = width * 0.73;
      const originY = height * 0.45;
      const radius = ripple * Math.hypot(width, height);

      for (let y = SPACING / 2; y < height; y += SPACING) {
        for (let x = SPACING / 2; x < width; x += SPACING) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          const pull = pointer.strength * Math.exp(-(distance * distance) / (2 * REACH * REACH));
          const wave = ripple < 1
            ? Math.exp(-(((Math.hypot(x - originX, y - originY) - radius) / 55) ** 2)) * (1 - ripple)
            : 0;
          context!.globalAlpha = Math.min(1, 0.19 + pull * 0.22 + wave * 0.35);
          context!.beginPath();
          context!.arc(x + (dx / distance) * pull * 10, y + (dy / distance) * pull * 10 - wave * 5, 1 + pull * 0.7 + wave * 0.9, 0, Math.PI * 2);
          context!.fill();
        }
      }
    }

    function tick(now: number) {
      const elapsed = last ? Math.min(now - last, 50) : 16;
      last = now;
      ripple = Math.min(1, ripple + elapsed / RIPPLE_MS);
      const ease = 1 - Math.exp(-elapsed / 90);
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;
      pointer.strength += (pointer.target - pointer.strength) * ease;

      const settled = ripple === 1
        && Math.abs(pointer.target - pointer.strength) < 0.004
        && Math.hypot(pointer.targetX - pointer.x, pointer.targetY - pointer.y) < 0.2;
      if (settled) pointer.strength = pointer.target;
      draw();
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function wake() {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    }

    function move(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch") return;
      const bounds = canvas!.getBoundingClientRect();
      pointer.targetX = event.clientX - bounds.left;
      pointer.targetY = event.clientY - bounds.top;
      if (pointer.strength < 0.01) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.target = 1;
      wake();
    }

    function leave() {
      pointer.target = 0;
      wake();
    }

    const observer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    observer.observe(canvas);
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    if (!motion.matches) wake();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="dot-field" aria-hidden="true" />;
}

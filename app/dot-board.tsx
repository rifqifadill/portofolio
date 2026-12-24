"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Language } from "./portfolio-data";

const HOLD_MS = 3600;
const SWEEP_MS = 1100;

const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribe(notify: () => void) {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/** Reads a word as a grid of on/off cells by drawing it at one pixel per cell. */
function rasterize(word: string, columns: number, rows: number, family: string) {
  const canvas = document.createElement("canvas");
  canvas.width = columns;
  canvas.height = rows;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.font = `800 100px ${family}`;
  const size = Math.min((columns * 0.88 * 100) / context.measureText(word).width, rows * 0.82);
  context.font = `800 ${size}px ${family}`;
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  const box = context.measureText(word);
  context.fillText(word, columns / 2, (rows + box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2);
  const pixels = context.getImageData(0, 0, columns, rows).data;
  return Float32Array.from({ length: columns * rows }, (_, cell) => pixels[cell * 4 + 3] / 255);
}

/** A board of dots that spells words, swells near the pointer, and ripples when pressed. */
export function DotBoard({ lang }: { lang: Language }) {
  const id = lang === "id";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(true);
  // With reduced motion the words still change, but dots only resize in place: no sweep, wave, or ripple.
  const calm = useSyncExternalStore(subscribe, () => window.matchMedia(reducedQuery).matches, () => false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const words = id ? ["RIFQI", "APLIKASI", "DATA"] : ["RIFQI", "APPS", "DATA"];
    const family = getComputedStyle(canvas).fontFamily;
    const pointer = { x: 0, y: 0, strength: 0, target: 0 };
    let ripples: { x: number; y: number; age: number }[] = [];
    let shapes: Float32Array[] = [];
    let columns = 0;
    let rows = 0;
    let cell = 0;
    let clock = SWEEP_MS;
    let word = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let disposed = false;

    const build = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = width > 900 ? 104 : width > 600 ? 84 : 62;
      cell = width / columns;
      rows = Math.ceil(height / cell);
      shapes = words.map((item) => rasterize(item, columns, rows, family));
      draw();
    };

    const draw = () => {
      if (!shapes.length) return;
      const current = shapes[word];
      const before = shapes[(word + words.length - 1) % words.length];
      const time = clock / 1000;
      const lit = new Path2D();
      const dim = new Path2D();
      const reach = cell * 9;

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const index = row * columns + column;
          const x = (column + 0.5) * cell;
          const y = (row + 0.5) * cell;
          // The new word sweeps in from the left with a slightly ragged edge.
          const ragged = ((column * 7 + row * 13) % 11) / 11;
          const start = (column / columns) * 0.6 + ragged * 0.12;
          const raw = calm ? Math.min(1, clock / SWEEP_MS) : Math.min(1, Math.max(0, (clock / SWEEP_MS - start) / 0.28));
          const progress = raw * raw * (3 - 2 * raw);
          const on = before[index] + (current[index] - before[index]) * progress;

          let swell = calm ? 0 : Math.sin(column * 0.19 + row * 0.13 - time * 1.7) * 0.035 + Math.sin(raw * Math.PI) * 0.12;
          let dx = 0;
          let dy = 0;
          if (pointer.strength > 0.01) {
            const px = x - pointer.x;
            const py = y - pointer.y;
            const distance = Math.hypot(px, py) || 1;
            const pull = pointer.strength * Math.exp(-(distance * distance) / (2 * reach * reach * 0.35));
            swell += pull * 0.22;
            dx = (px / distance) * pull * cell * 0.7;
            dy = (py / distance) * pull * cell * 0.7;
          }
          for (const ripple of ripples) {
            const ring = Math.hypot(x - ripple.x, y - ripple.y) - ripple.age * 0.75;
            swell += Math.exp(-((ring / (cell * 3)) ** 2)) * Math.max(0, 1 - ripple.age / 1400) * 0.32;
          }

          const radius = Math.min(0.56, Math.max(0.05, 0.1 + on * 0.33 + swell)) * cell;
          const path = on > 0.45 ? lit : dim;
          path.moveTo(x + dx + radius, y + dy);
          path.arc(x + dx, y + dy, radius, 0, Math.PI * 2);
        }
      }

      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      context.fillStyle = "#6f8dff";
      context.fill(dim);
      context.fillStyle = "#ffffff";
      context.fill(lit);
    };

    const tick = (now: number) => {
      const elapsed = last ? Math.min(now - last, 50) : 16;
      last = now;
      clock += elapsed;
      if (clock > SWEEP_MS + HOLD_MS) {
        clock = 0;
        word = (word + 1) % words.length;
      }
      pointer.strength += (pointer.target - pointer.strength) * (1 - Math.exp(-elapsed / 140));
      ripples = ripples.filter((ripple) => (ripple.age += elapsed) < 1400);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (playing && visible) frame = requestAnimationFrame(tick);
    };

    const locate = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const move = (event: PointerEvent) => {
      if (calm || event.pointerType === "touch") return;
      Object.assign(pointer, locate(event), { target: 1 });
    };
    const leave = () => { pointer.target = 0; };
    const press = (event: PointerEvent) => { if (playing && !calm) ripples.push({ ...locate(event), age: 0 }); };

    const resize = new ResizeObserver(build);
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    viewport.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerdown", press);
    document.fonts.load(`800 100px ${family}`, "RIFQI").then(() => { if (!disposed) build(); }, () => {});

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      viewport.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerdown", press);
    };
  }, [id, playing, calm]);

  return (
    <div className="board">
      <canvas ref={canvasRef} role="img" aria-label={id ? "Papan titik yang bergantian membentuk kata Rifqi, aplikasi, dan data" : "A board of dots spelling Rifqi, apps, and data in turn"} />
      {/* Appears on keyboard focus, so the motion can still be stopped */}
      <button type="button" className="button button-light" onClick={() => setPlaying(!playing)}>{playing ? (id ? "Jeda" : "Pause") : (id ? "Jalankan" : "Play")}</button>
    </div>
  );
}

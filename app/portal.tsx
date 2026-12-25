"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// The logo's two strokes (see logo.tsx) and the point the view flies into
const UPRIGHT = "M11 41V7.5";
const SWEEP = "M22 7.5h5.5a9 9 0 0 1 0 18H22L36 41";
const CENTER = { x: 23, y: 24.2 };
const INTO = { x: 32.4, y: 16.5 };

/** Scrolling flies through the R of the logo into a wall of project screenshots. Hidden with reduced motion. */
export function Portal({ images }: { images: string[] }) {
  const section = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = section.current!;
    const stage = box.firstElementChild as HTMLElement;
    const pen = canvas.current!.getContext("2d")!;
    const paper = getComputedStyle(document.documentElement).getPropertyValue("--paper");
    const strokes = [new Path2D(UPRIGHT), new Path2D(SWEEP)];
    let frame = 0;

    const update = () => {
      frame = 0;
      const width = stage.clientWidth, height = stage.clientHeight;
      if (!width) return;
      const { top, bottom } = box.getBoundingClientRect();
      if (top > innerHeight || bottom < 0) return;
      const travel = box.offsetHeight - height;
      const progress = Math.min(1, Math.max(0, (parseFloat(getComputedStyle(stage).top) - top) / travel));
      stage.style.setProperty("--through", String(progress));

      const ratio = Math.min(2, devicePixelRatio);
      const pixelWidth = Math.round(width * ratio), pixelHeight = Math.round(height * ratio);
      if (canvas.current!.width !== pixelWidth || canvas.current!.height !== pixelHeight) {
        canvas.current!.width = pixelWidth;
        canvas.current!.height = pixelHeight;
      }
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.globalCompositeOperation = "source-over";
      pen.clearRect(0, 0, width, height);
      const zoom = Math.min(1, progress / 0.88);
      if (zoom === 1) return; // through the logo
      pen.fillStyle = paper;
      pen.fillRect(0, 0, width, height);
      // Steady growth to the eye means multiplying the scale
      const from = Math.min(width * 0.62, height * 0.6) / 42;
      const to = Math.hypot(width, height) / 5;
      const scale = from * (to / from) ** (zoom ** 1.2);
      const drift = (1 - zoom) ** 2;
      const x = INTO.x + (CENTER.x - INTO.x) * drift;
      const y = INTO.y + (CENTER.y - INTO.y) * drift;
      pen.translate(width / 2, height / 2);
      pen.scale(scale, scale);
      pen.translate(-x, -y);
      pen.globalCompositeOperation = "destination-out";
      pen.lineWidth = 7.5;
      pen.lineCap = pen.lineJoin = "round";
      strokes.forEach((stroke) => pen.stroke(stroke));
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", queue, { passive: true });
    const resize = new ResizeObserver(queue);
    resize.observe(stage);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      resize.disconnect();
    };
  }, []);

  return (
    <div ref={section} className="portal" aria-hidden="true">
      <div className="portal-stage">
        <div className="portal-wall">
          {images.map((image) => (
            <div key={image}><Image src={image} alt="" fill sizes="(min-width: 701px) 30vw, 55vw" /></div>
          ))}
        </div>
        <canvas ref={canvas} />
      </div>
    </div>
  );
}

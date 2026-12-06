"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { useDict } from "@/i18n/client";

const seoul: [number, number] = [37.57, 126.98];
const regions: [number, number][] = [
  [35.68, 139.69], // Tokyo
  [1.35, 103.82], // Singapore
  [50.11, 8.68], // Frankfurt
  [37.77, -122.42], // San Francisco
];

export function Globe() {
  const label = useDict().globe;
  const holderRef = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const phi = useRef(2.6);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    // cobe changes the DOM around the canvas and the WebGL state, so it is created and destroyed outside React each time.
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%";
    holder.append(canvas);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = canvas.offsetWidth;
    let visible = true;
    let frame = 0;

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: phi.current,
      theta: 0.35,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.33],
      markerColor: [0.49, 0.56, 1],
      glowColor: [0.13, 0.13, 0.15],
      markers: [seoul, ...regions].map((location) => ({ location, size: 0.06 })),
      arcs: regions.map((to) => ({ from: seoul, to })),
      arcColor: [0.49, 0.56, 1],
      arcWidth: 0.6,
      arcHeight: 0.25,
    });

    // Scrolling turns the globe: half a turn while the section crosses the screen. Dragging adds to it.
    const render = () => {
      if (visible) {
        let turn = 0;
        if (!still) {
          const rect = holder.getBoundingClientRect();
          turn = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height))) * Math.PI;
        }
        globe.update({ phi: phi.current + turn, width: width * 2, height: width * 2 });
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    const resize = new ResizeObserver(() => (width = canvas.offsetWidth));
    resize.observe(canvas);
    const view = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    view.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      globe.destroy();
      holder.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={holderRef}
      role="img"
      aria-label={label}
      className="mx-auto aspect-square w-full max-w-[520px] cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={(e) => {
        drag.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (drag.current === null) return;
        phi.current += (e.clientX - drag.current) / 150;
        drag.current = e.clientX;
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    />
  );
}

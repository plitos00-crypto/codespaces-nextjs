"use client";

import { useEffect } from "react";

const SIZE = 64;
const PERIOD = 5000; // une brillance toutes les 5 s
const SHINE = 1200; // duree de la brillance
const FRAME = 70; // ~14 images/s pendant la brillance

export default function FaviconAnimator() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    let timer = 0;
    let stopped = false;

    const apply = (url) => {
      let links = document.querySelectorAll('link[rel~="icon"]');
      if (!links.length) {
        const l = document.createElement("link");
        l.rel = "icon";
        document.head.appendChild(l);
        links = [l];
      }
      links.forEach((l) => {
        l.type = "image/png";
        l.href = url;
      });
    };

    const draw = (p) => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(img, 0, 0, SIZE, SIZE);
      if (p >= 0) {
        const x = -24 + (SIZE + 48) * p;
        const g = ctx.createLinearGradient(x - 18, 0, x + 18, 26);
        g.addColorStop(0, "rgba(255,244,214,0)");
        g.addColorStop(0.5, "rgba(255,244,214,0.9)");
        g.addColorStop(1, "rgba(255,244,214,0)");
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, SIZE, SIZE);
        ctx.globalCompositeOperation = "source-over";
      }
      apply(canvas.toDataURL("image/png"));
    };

    const start = performance.now();
    const tick = () => {
      if (stopped) return;
      const t = (performance.now() - start) % PERIOD;
      if (t < SHINE) {
        draw(t / SHINE);
        timer = setTimeout(tick, FRAME);
      } else {
        draw(-1);
        timer = setTimeout(tick, PERIOD - t);
      }
    };

    img.onload = tick;
    img.src = "/icon.png";

    return () => {
      stopped = true;
      clearTimeout(timer);
      apply("/icon.png");
    };
  }, []);

  return null;
}

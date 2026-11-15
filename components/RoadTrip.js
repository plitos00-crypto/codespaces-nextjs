"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const C = { bordeaux: "#7a1f3d", champagne: "#e6d0a1", light: "#f4ead2", ink: "#0a0a0a" };
const PUFFS = 14;

function buildGeometry(container) {
  const W = container.clientWidth;
  const H = container.offsetHeight;
  const vh = window.innerHeight;
  const cTop = container.getBoundingClientRect().top;
  const edge = Math.max(26, W * 0.045);
  const left = edge;
  const right = W - edge;
  const startEl = container.querySelector("[data-road-start]");
  const startRect = startEl ? startEl.getBoundingClientRect() : null;
  const yStart = startRect ? startRect.top - cTop + startRect.height / 2 : vh * 0.84;
  const yEnd = Math.max(yStart + 300, H - vh * 0.4);

  const stations = [...container.querySelectorAll("[data-station]")]
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { label: el.dataset.station, y: r.top - cTop + r.height / 2 };
    })
    .filter((s) => s.y > yStart + 120 && s.y < yEnd - 120)
    .sort((a, b) => a.y - b.y);

  const pts = [{ x: W / 2, y: yStart, label: "RAK", side: "c" }];
  stations.forEach((s, i) => {
    const onRight = i % 2 === 0;
    pts.push({ x: onRight ? right : left, y: s.y, label: s.label, side: onRight ? "r" : "l" });
  });
  pts.push({ x: W / 2, y: yEnd, label: "", side: "c" });

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const my = (a.y + b.y) / 2;
    d += ` C ${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
  }

  // Zones sombres / claires : les phares s'allument sur les sections sombres
  const zones = [...container.children]
    .filter((el) => el.tagName === "SECTION")
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top - cTop, bottom: r.bottom - cTop, dark: /\bbg-ink\b/.test(el.className) };
    });

  return { W, H, d, pts, zones, showLabels: W >= 768, carScale: W < 768 ? 0.75 : 1 };
}

export default function RoadTrip({ children }) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const baseRef = useRef(null);
  const trailRef = useRef(null);
  const underRef = useRef(null);
  const carRef = useRef(null);
  const beamRef = useRef(null);
  const [geo, setGeo] = useState(null);

  // 1) Mesure de la page et construction du trace
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = containerRef.current;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setGeo(buildGeometry(el)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("load", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("load", measure);
    };
  }, []);

  // 2) Voiture liee au defilement
  useEffect(() => {
    if (!geo) return;
    const el = containerRef.current;
    const path = baseRef.current;
    const trail = trailRef.current;
    const under = underRef.current;
    const car = carRef.current;
    const svg = svgRef.current;
    if (!path || !trail || !under || !car || !svg) return;

    const total = path.getTotalLength();
    const N = 1200;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const l = (total * i) / N;
      const p = path.getPointAtLength(l);
      pts.push({ x: p.x, y: p.y, l });
    }
    trail.style.strokeDasharray = `0 ${total}`;
    under.style.strokeDasharray = `0 ${total}`;

    const markers = [...svg.querySelectorAll("[data-marker-y]")].map((m) => ({
      m,
      y: Number(m.dataset.markerY),
      ring: m.querySelector("[data-ring]"),
    }));
    const puffs = [...svg.querySelectorAll("[data-puff]")];

    let lastSpawn = null;
    let puffIndex = 0;
    let isDark = null;

    const update = () => {
      const target = window.innerHeight * 0.6 - el.getBoundingClientRect().top;
      let lo = 0;
      let hi = N;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pts[mid].y < target) lo = mid + 1;
        else hi = mid;
      }
      const i = Math.min(Math.max(lo, 1), N);
      const a = pts[i - 1];
      const b = pts[i];
      const t = b.y === a.y ? 0 : Math.min(Math.max((target - a.y) / (b.y - a.y), 0), 1);
      const x = a.x + (b.x - a.x) * t;
      const y = a.y + (b.y - a.y) * t;
      const l = a.l + (b.l - a.l) * t;

      const p0 = pts[Math.max(i - 4, 0)];
      const p1 = pts[Math.min(i + 3, N)];
      const angle = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;

      car.setAttribute("transform", `translate(${x} ${y}) rotate(${angle}) scale(${geo.carScale})`);
      trail.style.strokeDasharray = `${l} ${total}`;
      under.style.strokeDasharray = `${l} ${total}`;

      // Stations : ligne allumee + onde lumineuse a l'arrivee
      markers.forEach(({ m, y: my, ring }) => {
        const reached = y >= my - 4;
        m.style.opacity = reached ? "1" : "0.35";
        if (reached && m.dataset.on !== "1") {
          m.dataset.on = "1";
          if (ring) {
            gsap.killTweensOf(ring);
            gsap.fromTo(ring, { attr: { r: 9 }, opacity: 0.9 }, { attr: { r: 32 }, opacity: 0, duration: 1.2, ease: "power2.out" });
          }
        } else if (!reached) {
          m.dataset.on = "0";
        }
      });

      // Phares : intenses sur fond sombre, discrets sur fond clair
      const zone = geo.zones.find((z) => y >= z.top && y < z.bottom);
      const dark = zone ? zone.dark : true;
      if (dark !== isDark && beamRef.current) {
        isDark = dark;
        beamRef.current.style.opacity = dark ? "1" : "0.3";
      }

      // Poussiere du desert derriere la voiture
      if (lastSpawn === null) lastSpawn = l;
      const moved = Math.abs(l - lastSpawn);
      if (moved > 80) {
        lastSpawn = l;
      } else if (moved > 15 && puffs.length) {
        lastSpawn = l;
        const rad = (angle * Math.PI) / 180;
        const back = 28 * geo.carScale;
        const px = x - Math.cos(rad) * back + (Math.random() - 0.5) * 5;
        const py = y - Math.sin(rad) * back + (Math.random() - 0.5) * 5;
        const puff = puffs[puffIndex++ % puffs.length];
        gsap.killTweensOf(puff);
        gsap.fromTo(
          puff,
          { attr: { cx: px, cy: py, r: 2 }, opacity: 0.5 },
          { attr: { r: 10 + Math.random() * 4, cx: px - Math.cos(rad) * 10, cy: py - Math.sin(rad) * 10 }, opacity: 0, duration: 1.2, ease: "power1.out" }
        );
      }
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: update,
      onRefresh: update,
    });
    update();
    return () => {
      st.kill();
      puffs.forEach((p) => gsap.killTweensOf(p));
      markers.forEach(({ ring }) => ring && gsap.killTweensOf(ring));
    };
  }, [geo]);

  return (
    <div ref={containerRef} className="relative">
      {children}

      {geo ? (
        <svg
          ref={svgRef}
          aria-hidden="true"
          width={geo.W}
          height={geo.H}
          viewBox={`0 0 ${geo.W} ${geo.H}`}
          className="pointer-events-none absolute left-0 top-0 z-30"
        >
          <path
            ref={baseRef}
            d={geo.d}
            fill="none"
            stroke={C.bordeaux}
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
          <path
            ref={underRef}
            d={geo.d}
            fill="none"
            stroke="#5a1530"
            strokeOpacity="0.35"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            ref={trailRef}
            d={geo.d}
            fill="none"
            stroke={C.champagne}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 2px rgba(122,31,61,0.9))" }}
          />

          {geo.pts.slice(0, -1).map((p, i) => (
            <g key={i} data-marker-y={p.y} style={{ opacity: 0.35, transition: "opacity .5s" }}>
              <circle data-ring cx={p.x} cy={p.y} r="9" fill="none" stroke="#7a1f3d" strokeWidth="1.6" opacity="0" />
              <circle cx={p.x} cy={p.y} r="9" fill={C.ink} stroke={C.champagne} strokeWidth="2" />
              <circle cx={p.x} cy={p.y} r="3.5" fill={C.champagne} />
              {geo.showLabels && p.label ? (
                <text
                  x={p.side === "r" ? p.x - 18 : p.x + 18}
                  y={p.y + 4}
                  textAnchor={p.side === "r" ? "end" : "start"}
                  fill={C.champagne}
                  stroke={C.ink}
                  strokeWidth="4"
                  strokeOpacity="0.6"
                  paintOrder="stroke"
                  fontSize="11"
                  letterSpacing="3"
                  style={{ textTransform: "uppercase", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                >
                  {p.label}
                </text>
              ) : null}
            </g>
          ))}

          {Array.from({ length: PUFFS }).map((_, k) => (
            <circle key={k} data-puff cx="-50" cy="-50" r="2" fill="#e6d0a1" opacity="0" />
          ))}

          <g ref={carRef}>
            <defs>
              <linearGradient id="van-paint" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3a3a3a" />
                <stop offset="0.18" stopColor="#141414" />
                <stop offset="0.5" stopColor="#232323" />
                <stop offset="0.82" stopColor="#0d0d0d" />
                <stop offset="1" stopColor="#303030" />
              </linearGradient>
              <linearGradient id="van-roof" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2a2a2a" />
                <stop offset="1" stopColor="#0b0b0b" />
              </linearGradient>
              <linearGradient id="van-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3a3a3a" />
                <stop offset="0.5" stopColor="#0f0f0f" />
                <stop offset="1" stopColor="#050505" />
              </linearGradient>
              <linearGradient id="van-beam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#f4ead2" stopOpacity="0.6" />
                <stop offset="1" stopColor="#f4ead2" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="van-shadow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#000000" stopOpacity="0.65" />
                <stop offset="1" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="van-tailglow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#7a1f3d" stopOpacity="0.5" />
                <stop offset="1" stopColor="#7a1f3d" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g transform="scale(0.8)">
              <ellipse cx="0" cy="2" rx="41" ry="18" fill="url(#van-shadow)" />

              <g ref={beamRef} style={{ transition: "opacity .6s ease" }}>
                <path d="M 29 -6.5 L 108 -27 L 108 -2 Z" fill="url(#van-beam)" />
                <path d="M 29 6.5 L 108 27 L 108 2 Z" fill="url(#van-beam)" />
              </g>
              <ellipse cx="-34" cy="0" rx="8" ry="13" fill="url(#van-tailglow)" />

              <rect x="13.5" y="-14" width="11" height="4.6" rx="1.8" fill="#050505" stroke="#2a2a2a" strokeWidth="0.5" />
              <rect x="13.5" y="9.4" width="11" height="4.6" rx="1.8" fill="#050505" stroke="#2a2a2a" strokeWidth="0.5" />
              <rect x="-25" y="-14" width="11" height="4.6" rx="1.8" fill="#050505" stroke="#2a2a2a" strokeWidth="0.5" />
              <rect x="-25" y="9.4" width="11" height="4.6" rx="1.8" fill="#050505" stroke="#2a2a2a" strokeWidth="0.5" />

              <path d="M 10 -11.5 L 13 -15 L 8.6 -15.3 L 7.8 -11.8 Z" fill="#0a0a0a" stroke="#e6d0a1" strokeOpacity="0.55" strokeWidth="0.4" />
              <path d="M 10 11.5 L 13 15 L 8.6 15.3 L 7.8 11.8 Z" fill="#0a0a0a" stroke="#e6d0a1" strokeOpacity="0.55" strokeWidth="0.4" />

              <path
                d="M -32 -9.5 C -32 -11.5 -30.5 -12 -28 -12 L 14 -12 C 22 -12 28 -10.5 31 -7 C 32.5 -5 33 -2.5 33 0 C 33 2.5 32.5 5 31 7 C 28 10.5 22 12 14 12 L -28 12 C -30.5 12 -32 11.5 -32 9.5 Z"
                fill="url(#van-paint)"
                stroke="#e6d0a1"
                strokeOpacity="0.55"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />
              <path d="M -27 -11.2 L 12 -11.2 M -27 11.2 L 12 11.2" stroke="#e6d0a1" strokeOpacity="0.35" strokeWidth="0.5" fill="none" />

              <path d="M 18 -4.8 C 23 -5.3 27 -4.2 30 -2.2 M 18 4.8 C 23 5.3 27 4.2 30 2.2" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.6" strokeLinecap="round" />
              <path d="M 16 -9.5 C 22 -9.5 27 -8 29.5 -5.5" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="0.7" strokeLinecap="round" />

              <path d="M 15.6 -9.3 C 17.4 -5 17.4 5 15.6 9.3 L 7.6 9.9 L 7.6 -9.9 Z" fill="url(#van-glass)" stroke="#000000" strokeOpacity="0.6" strokeWidth="0.5" />
              <path d="M 14.6 -8.4 L 9.2 -8.8 L 9 -3.4 L 15 -2.4 Z" fill="#ffffff" opacity="0.16" />

              <rect x="-30" y="-9.8" width="37.6" height="19.6" rx="2.6" fill="url(#van-roof)" stroke="#e6d0a1" strokeOpacity="0.25" strokeWidth="0.5" />
              <rect x="-19" y="-5.6" width="21" height="11.2" rx="2.2" fill="url(#van-glass)" stroke="#000000" strokeOpacity="0.5" strokeWidth="0.5" />
              <path d="M -16 -4.6 L -4 -4.9 L -5 -1.2 L -16.5 -1 Z" fill="#ffffff" opacity="0.14" />
              <path d="M -29 -8.7 L 6.4 -8.7 M -29 8.7 L 6.4 8.7" stroke="#e6d0a1" strokeOpacity="0.8" strokeWidth="0.9" strokeLinecap="round" fill="none" />
              <path d="M -27 -7 L 5 -7.2" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="0.7" strokeLinecap="round" fill="none" />

              <path d="M -30 -8.6 L -31.7 -8 L -31.7 8 L -30 8.6 Z" fill="url(#van-glass)" />

              <path d="M 27.6 -7.6 L 31.6 -4.6 L 30.8 -3.5 L 26.8 -6.1 Z" fill="#f4ead2" />
              <path d="M 27.6 7.6 L 31.6 4.6 L 30.8 3.5 L 26.8 6.1 Z" fill="#f4ead2" />
              <circle cx="29" cy="-5.8" r="3.2" fill="#f4ead2" opacity="0.28" />
              <circle cx="29" cy="5.8" r="3.2" fill="#f4ead2" opacity="0.28" />
              <rect x="32.1" y="-2.6" width="0.9" height="5.2" rx="0.4" fill="#e6d0a1" />

              <rect x="-32.5" y="-10.6" width="1.4" height="4.8" rx="0.6" fill="#7a1f3d" />
              <rect x="-32.5" y="5.8" width="1.4" height="4.8" rx="0.6" fill="#7a1f3d" />
              <rect x="-32.3" y="-5.8" width="0.9" height="11.6" fill="#7a1f3d" opacity="0.45" />
            </g>
          </g>
        </svg>
      ) : null}
    </div>
  );
}

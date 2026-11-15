"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const C = { bordeaux: "#7a1f3d", champagne: "#e6d0a1", light: "#f4ead2", ink: "#0a0a0a" };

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

  return { W, H, d, pts, showLabels: W >= 768, carScale: W < 768 ? 0.75 : 1 };
}

export default function RoadTrip({ children }) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const baseRef = useRef(null);
  const trailRef = useRef(null);
  const carRef = useRef(null);
  const [geo, setGeo] = useState(null);

  // 1) قياس الصفحة وبناء المسار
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

  // 2) ربط السيارة بالتمرير
  useEffect(() => {
    if (!geo) return;
    const el = containerRef.current;
    const path = baseRef.current;
    const trail = trailRef.current;
    const car = carRef.current;
    const svg = svgRef.current;
    if (!path || !trail || !car || !svg) return;

    const total = path.getTotalLength();
    const N = 1200;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const l = (total * i) / N;
      const p = path.getPointAtLength(l);
      pts.push({ x: p.x, y: p.y, l });
    }
    trail.style.strokeDasharray = `0 ${total}`;
    const markers = [...svg.querySelectorAll("[data-marker-y]")].map((m) => ({
      m,
      y: Number(m.dataset.markerY),
    }));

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
      markers.forEach(({ m, y: my }) => {
        m.style.opacity = y >= my - 4 ? "1" : "0.35";
      });
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: update,
      onRefresh: update,
    });
    update();
    return () => st.kill();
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

          <g ref={carRef}>
            <g transform="translate(-20 -10)">
              <rect x="0" y="0" width="40" height="20" rx="7" fill={C.bordeaux} stroke={C.champagne} strokeWidth="1.5" />
              <rect x="13" y="2.5" width="14" height="15" rx="3" fill={C.ink} opacity="0.85" />
              <rect x="28" y="3.5" width="7" height="13" rx="2" fill={C.ink} opacity="0.7" />
              <circle cx="38" cy="4" r="1.8" fill={C.light} />
              <circle cx="38" cy="16" r="1.8" fill={C.light} />
              <rect x="1" y="3.5" width="2" height="4" rx="1" fill={C.champagne} />
              <rect x="1" y="12.5" width="2" height="4" rx="1" fill={C.champagne} />
            </g>
          </g>
        </svg>
      ) : null}
    </div>
  );
}

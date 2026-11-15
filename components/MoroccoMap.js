import { feature, merge } from "topojson-client";
import { geoMercator, geoPath, geoGraticule10 } from "d3-geo";
import topo from "world-atlas/countries-50m.json";
import { siteConfig } from "../lib/config";
import Reveal from "./Reveal";
import MapAnimator from "./MapAnimator";

const W = 800;
const H = 800;
const C = { bordeaux: "#7a1f3d", champagne: "#e6d0a1", ink: "#0a0a0a" };

const MARRAKECH = [-7.99, 31.63];
const OUARZAZATE = [-6.91, 30.92];
const ORIGINS = [
  { id: "london", ll: [-0.13, 51.51], dx: 12, anchor: "start" },
  { id: "paris", ll: [2.35, 48.86], dx: 12, anchor: "start" },
  { id: "madrid", ll: [-3.7, 40.42], dx: -12, anchor: "end" },
];

function buildMap() {
  const projection = geoMercator().fitExtent(
    [[20, 20], [W - 20, H - 20]],
    { type: "MultiPoint", coordinates: [[-20, 19], [16, 53]] }
  );
  projection.clipExtent([[-4, -4], [W + 4, H + 4]]);
  const path = geoPath(projection).digits(1);

  const merged = Boolean(siteConfig.mergeWesternSahara);
  const features = feature(topo, topo.objects.countries).features;
  const excluded = new Set(merged ? ["504", "732"] : ["504"]);

  const landD = features
    .filter((f) => !excluded.has(f.id))
    .map((f) => path(f))
    .filter(Boolean)
    .join("");

  const moroccoShape = merged
    ? merge(topo, topo.objects.countries.geometries.filter((g) => g.id === "504" || g.id === "732"))
    : features.find((f) => f.id === "504");
  const moroccoD = path(moroccoShape) || "";

  const gratD = path(geoGraticule10()) || "";

  const mk = projection(MARRAKECH);
  const oz = projection(OUARZAZATE);
  const label = projection([-7.5, 34.9]);

  const origins = ORIGINS.map((o) => {
    const [x, y] = projection(o.ll);
    const dx = mk[0] - x;
    const dy = mk[1] - y;
    const len = Math.hypot(dx, dy);
    const cx = (x + mk[0]) / 2 + (-dy / len) * len * 0.22;
    const cy = (y + mk[1]) / 2 + (dx / len) * len * 0.22;
    return { ...o, x, y, d: `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${mk[0].toFixed(1)} ${mk[1].toFixed(1)}` };
  });

  return { landD, moroccoD, gratD, mk, oz, label, origins };
}

export default function MoroccoMap({ dict }) {
  const m = dict.morocco;
  const map = buildMap();
  const font = { fontFamily: "var(--font-inter), system-ui, sans-serif", textTransform: "uppercase" };

  return (
    <section
      id="morocco"
      data-station={m.station}
      className="relative scroll-mt-20 overflow-hidden bg-ink bg-[radial-gradient(ellipse_at_70%_50%,rgba(122,31,61,0.35),transparent_60%)] px-6 py-24 text-white"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-champagne">{m.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">{m.title}</h2>
          <p className="mt-6 max-w-md text-white/70">{m.text}</p>
        </Reveal>

        <MapAnimator>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={m.alt} className="h-auto w-full">
            <defs>
              <filter id="morocco-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>

            <g data-land>
              <path d={map.gratD} fill="none" stroke={C.champagne} strokeOpacity="0.07" strokeWidth="0.6" />
              <path
                d={map.landD}
                fill={C.champagne}
                fillOpacity="0.08"
                stroke={C.champagne}
                strokeOpacity="0.25"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
            </g>

            <g data-morocco>
              <path d={map.moroccoD} fill="none" stroke={C.champagne} strokeOpacity="0.55" strokeWidth="7" filter="url(#morocco-glow)" />
              <path d={map.moroccoD} fill={C.bordeaux} stroke={C.champagne} strokeWidth="1.6" strokeLinejoin="round" />
            </g>

            {map.origins.map((o) => (
              <path
                key={o.id}
                data-route
                d={o.d}
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="0"
                fill="none"
                stroke={C.champagne}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            ))}

            {map.origins.map((o) => (
              <g key={`${o.id}-pin`} data-pin>
                <circle cx={o.x} cy={o.y} r="4" fill={C.champagne} />
                <text
                  x={o.x + o.dx}
                  y={o.y + 5}
                  textAnchor={o.anchor}
                  fill={C.champagne}
                  fillOpacity="0.8"
                  fontSize="17"
                  letterSpacing="3"
                  className="max-sm:hidden"
                  style={font}
                >
                  {m.cities[o.id]}
                </text>
              </g>
            ))}

            <text
              data-pin
              x={map.label[0]}
              y={map.label[1]}
              textAnchor="end"
              fill={C.champagne}
              fontSize="30"
              letterSpacing="7"
              style={{ ...font, fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {m.country}
            </text>

            <g data-pin>
              <circle cx={map.oz[0]} cy={map.oz[1]} r="5" fill={C.champagne} stroke={C.ink} strokeWidth="1.5" />
              <text
                x={map.oz[0] + 12}
                y={map.oz[1] + 24}
                fill="#ffffff"
                fillOpacity="0.85"
                fontSize="19"
                letterSpacing="2"
                style={font}
              >
                {m.cities.ouarzazate}
              </text>
            </g>

            <g data-pin>
              <circle
                cx={map.mk[0]}
                cy={map.mk[1]}
                r="9"
                fill={C.champagne}
                fillOpacity="0.55"
                className="animate-ping motion-reduce:animate-none"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
              <circle cx={map.mk[0]} cy={map.mk[1]} r="7" fill={C.champagne} stroke={C.ink} strokeWidth="2" />
              <text
                x={map.mk[0] - 16}
                y={map.mk[1] + 8}
                textAnchor="end"
                fill="#ffffff"
                fontSize="26"
                fontWeight="600"
                letterSpacing="3"
                style={font}
              >
                {m.cities.marrakech}
              </text>
            </g>
          </svg>
        </MapAnimator>
      </div>
    </section>
  );
}

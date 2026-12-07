"use client";

import { useEffect, useRef, useState } from "react";

const stops = [
  { label: "Base camp briefing & practice lap", at: 0 },
  { label: "Rice terrace trail", at: 0.16 },
  { label: "Bamboo jungle & muddy track", at: 0.34 },
  { label: "River crossing", at: 0.52 },
  { label: "Dark irrigation tunnel", at: 0.7 },
  { label: "Ride under the waterfall", at: 0.86 },
  { label: "Hot shower & lunch", at: 1 },
];

const ROUTE =
  "M60 470 C140 470 150 380 230 370 S360 410 400 330 S330 210 420 180 S560 230 600 300 S700 420 780 380 S860 240 820 150 S900 60 960 110";

export default function AtvRoute({ showCta = true }: { showCta?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(0);
  const [len, setLen] = useState(2000);
  const [pos, setPos] = useState({ x: 60, y: 470, a: 0 });

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const L = path.getTotalLength();
    setLen(L);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when section top hits 85% of viewport, 1 when its bottom reaches 60%
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.25)));
      setProgress(p);
      const pt = path.getPointAtLength(p * L);
      const pt2 = path.getPointAtLength(Math.min(L, p * L + 2));
      setPos({ x: pt.x, y: pt.y, a: (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const flip = Math.abs(pos.a) > 90;

  return (
    <div className="atv-wrap" ref={wrapRef}>
      <svg className="atv-svg" viewBox="0 0 1000 540" role="img" aria-label="Animated map of the Ubud ATV route through rice terraces, jungle, a river, a tunnel and a waterfall">
        <defs>
          <linearGradient id="atvSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe8d8" />
            <stop offset="1" stopColor="#e9f0dc" />
          </linearGradient>
          <pattern id="terr" width="40" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 10 Q20 2 40 10" stroke="#6aa84f" strokeWidth="3" fill="none" />
          </pattern>
        </defs>
        <rect width="1000" height="540" fill="url(#atvSky)" />

        {/* Rice terraces */}
        <path d="M120 300 Q220 250 330 300 L360 450 Q240 470 110 440Z" fill="url(#terr)" />
        <text x="170" y="290" fontSize="18" fontWeight="700" fill="#2f6b4c">Rice terraces</text>

        {/* Jungle */}
        {[[360, 160], [390, 120], [430, 150], [470, 125], [500, 165], [330, 200]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="34" fill={i % 2 ? "#2f6b4c" : "#3f8a5c"} />
            <rect x={x - 3} y={y + 20} width="6" height="30" fill="#5b3b1f" />
          </g>
        ))}
        <text x="370" y="90" fontSize="18" fontWeight="700" fill="#1f4d36">Bamboo jungle</text>

        {/* River */}
        <path d="M540 0 C600 120 520 240 610 320 S640 470 600 540" stroke="#5fb3c9" strokeWidth="34" fill="none" opacity=".85" />
        <path d="M540 0 C600 120 520 240 610 320 S640 470 600 540" stroke="#bfe8f2" strokeWidth="6" fill="none" strokeDasharray="12 18">
          <animate attributeName="stroke-dashoffset" from="0" to="-60" dur="2s" repeatCount="indefinite" />
        </path>
        <text x="640" y="320" fontSize="18" fontWeight="700" fill="#1e6f86">River</text>

        {/* Tunnel */}
        <path d="M730 430 a50 50 0 0 1 100 0 v20 h-100z" fill="#6b5a4a" />
        <path d="M748 450 a32 32 0 0 1 64 0z" fill="#1b1410" />
        <text x="735" y="485" fontSize="18" fontWeight="700" fill="#4a3a2a">Tunnel</text>

        {/* Waterfall */}
        <rect x="860" y="40" width="70" height="40" rx="8" fill="#5a6e5a" />
        <path d="M880 80 C878 120 884 160 880 200" stroke="#e9fbff" strokeWidth="22" fill="none" opacity=".95">
          <animate attributeName="stroke-dasharray" values="0 0;8 4;0 0" dur="1.4s" repeatCount="indefinite" />
        </path>
        <ellipse cx="880" cy="205" rx="40" ry="10" fill="#bfe8f2" />
        <text x="900" y="240" fontSize="18" fontWeight="700" fill="#1e6f86">Waterfall</text>

        {/* Base camp */}
        <rect x="30" y="440" width="70" height="40" fill="#c18d50" />
        <path d="M22 440 L65 410 L108 440Z" fill="#8b5a3c" />
        <text x="20" y="510" fontSize="18" fontWeight="700" fill="#4a3a2a">Base camp</text>

        {/* Route: faint full path + animated progress */}
        <path d={ROUTE} stroke="#8a5a2b" strokeOpacity=".25" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path
          ref={pathRef}
          d={ROUTE}
          stroke="#e8692c"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - progress)}
        />

        {/* ATV rider */}
        <g transform={`translate(${pos.x} ${pos.y}) ${flip ? "scale(-1 1)" : ""}`}>
          <g transform="translate(0 -18)">
            <rect x="-22" y="-8" width="44" height="14" rx="4" fill="#e8692c" />
            <rect x="-6" y="-20" width="10" height="14" fill="#1f4d36" />
            <circle cx="0" cy="-26" r="7" fill="#f2a516" stroke="#222" strokeWidth="2" />
            <circle cx="-14" cy="9" r="9" fill="#222" />
            <circle cx="16" cy="9" r="9" fill="#222" />
          </g>
        </g>
      </svg>

      <div>
        <p className="eyebrow">Ubud ATV route · scroll to ride</p>
        <h2>Feel the ride before you book it</h2>
        <p className="lead">
          This is the real trail near Ubud. You start at the base camp, ride along rice terraces, into bamboo jungle, splash through
          the river, roar through a pitch-dark old irrigation tunnel and finish right under a waterfall.
        </p>
        <ol className="atv-stops">
          {stops.map((s, i) => (
            <li key={s.label} className={progress >= s.at - 0.02 ? "on" : ""}>
              <span className="n">{i + 1}</span>
              {s.label}
            </li>
          ))}
        </ol>
        {showCta ? (
          <a className="btn btn-primary" href="/experiences/ubud-atv-ride-waterfall-tunnel">
            See ATV price & details →
          </a>
        ) : (
          <a className="btn btn-primary" href="#plan">
            Book this ride →
          </a>
        )}
      </div>
    </div>
  );
}

import { useId } from "react";
import { baliOutline, penidaOutline, places, project, type PlaceKey } from "@/lib/places";

const W = 600, H = 360;
const toPath = (pts: [number, number][]) =>
  pts.map(([lng, lat], i) => { const p = project(lng, lat, W, H); return `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(" ") + "Z";

export default function BaliMap({ stops, className = "" }: { stops: PlaceKey[]; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const seq = stops.filter((s, i) => i === 0 || s !== stops[i - 1]);
  const pts = seq.map((k) => ({ k, ...project(places[k].lng, places[k].lat, W, H) }));
  const route = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const unique = [...new Map(pts.map((p) => [p.k, p])).values()];
  return (
    <svg className={`bali-map ${className}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Route map of Bali: ${unique.map((u) => places[u.k].name).join(", ")}`}>
      <defs>
        <linearGradient id={`sea${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6f1ee" /><stop offset="1" stopColor="#d5e8e3" /></linearGradient>
        <linearGradient id={`land${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4ecd9" /><stop offset="1" stopColor="#e9dcc0" /></linearGradient>
      </defs>
      <rect width={W} height={H} rx="18" fill={`url(#sea${uid})`} />
      <path d={toPath(baliOutline)} fill={`url(#land${uid})`} stroke="#c9b48a" strokeWidth="1.5" />
      <path d={toPath(penidaOutline)} fill={`url(#land${uid})`} stroke="#c9b48a" strokeWidth="1.5" />
      {/* Volcano markers */}
      {[[115.375, -8.242], [115.508, -8.343]].map(([lng, lat], i) => { const p = project(lng, lat, W, H); return <path key={i} d={`M${p.x - 9} ${p.y + 6} L${p.x} ${p.y - 8} L${p.x + 9} ${p.y + 6}Z`} fill="#b9a27a" opacity=".7" />; })}
      <path className="route" d={route} fill="none" stroke="var(--accent, #e8692c)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 6" pathLength={1000} />
      {unique.map((p, i) => (
        <g key={p.k} className="pin" style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
          <circle cx={p.x} cy={p.y} r="7" fill="var(--accent, #e8692c)" stroke="#fff" strokeWidth="2.5" />
          <text x={p.x + (p.x > W * 0.8 ? -10 : 10)} y={p.y - 9} textAnchor={p.x > W * 0.8 ? "end" : "start"} fontSize="13" fontWeight="700" fill="#2a2a2a" paintOrder="stroke" stroke="#fffaf0" strokeWidth="4">{places[p.k].name}</text>
        </g>
      ))}
      <text x={W - 16} y={H - 14} textAnchor="end" fontSize="11" fill="#7a8a80">Indian Ocean</text>
    </svg>
  );
}

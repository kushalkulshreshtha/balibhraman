import type { Experience } from "@/lib/experiences";

type Scene = Experience["scene"];

const skies: Record<Scene, [string, string]> = {
  kecak: ["#5a1f3d", "#ff8a3d"],
  party: ["#3a1a7a", "#ff7aa8"],
  ceremony: ["#f6c15b", "#fff1cf"],
  atv: ["#9fd3c7", "#e9f3d2"],
  batur: ["#2b2350", "#f59e5b"],
  sea: ["#58c0e0", "#d8f3f7"],
  river: ["#7cc5a9", "#e2f4e6"],
  swing: ["#ffb88c", "#ffe7c2"],
  villa: ["#f7a6b6", "#ffe2d1"],
  temple: ["#f3a952", "#fde6b8"],
  water: ["#8fd1d9", "#eaf7f2"],
  market: ["#f3b453", "#fdecc7"],
  spa: ["#a9d6c2", "#f3efe2"],
  cliff: ["#ff8a5c", "#ffd3a3"],
};

/** Lightweight SVG illustrations used until real photos arrive. */
export default function SceneArt({ scene, className, title }: { scene: Scene; className?: string; title?: string }) {
  const [top, bottom] = skies[scene];
  const id = `g-${scene}`;
  return (
    <svg className={className} viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label={title ?? scene}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id})`} />
      {renderScene(scene)}
    </svg>
  );
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#1f4d36">
      <path d="M0 0 C3 -30 6 -60 2 -90" stroke="#4a3a22" strokeWidth="4" fill="none" />
      <path d="M2 -90 C-20 -95 -38 -85 -48 -70 C-30 -82 -14 -84 2 -88Z" />
      <path d="M2 -90 C22 -98 42 -90 52 -74 C34 -84 18 -86 2 -88Z" />
      <path d="M2 -90 C-8 -110 -26 -116 -40 -112 C-22 -106 -10 -100 2 -90Z" />
      <path d="M2 -90 C14 -112 32 -116 44 -110 C26 -106 14 -100 2 -90Z" />
    </g>
  );
}

function Terraces({ y = 170, color = "#6aa84f" }: { y?: number; color?: string }) {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M0 ${y + i * 22} Q 100 ${y - 14 + i * 22} 200 ${y + i * 22} T 400 ${y + i * 22} V 250 H 0Z`}
          fill={color}
          opacity={0.55 + i * 0.15}
        />
      ))}
    </g>
  );
}

function Gate({ x, y, s = 1, fill = "#3b2418" }: { x: number; y: number; s?: number; fill?: string }) {
  // Candi bentar: Balinese split gate
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <path d="M-60 0 V-40 H-52 V-60 H-46 V-80 H-40 V-100 H-34 V-118 H-28 V-130 H-14 V0Z" />
      <path d="M60 0 V-40 H52 V-60 H46 V-80 H40 V-100 H34 V-118 H28 V-130 H14 V0Z" />
      <rect x="-70" y="0" width="140" height="10" />
    </g>
  );
}

function renderScene(scene: Scene) {
  switch (scene) {
    case "party":
      return (
        <g>
          {[-25, -8, 8, 25].map((r, i) => (
            <path key={i} d="M200 190 L190 0 L210 0Z" fill="#fff" opacity=".18" transform={`rotate(${r} 200 190)`} />
          ))}
          <circle cx="200" cy="130" r="30" fill="#ffd36b" />
          <path d="M0 140 H400 V190 H0Z" fill="#5b3a8c" />
          <path d="M0 190 H400 V250 H0Z" fill="#241232" />
          <rect x="40" y="200" width="320" height="22" rx="4" fill="#36c3d9" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={150 + i * 8.5} y={180 - (i * 37) % 20} width="6" height={10 + (i * 37) % 20} fill={["#f2a516", "#ff5fa2", "#4dd6ff"][i % 3]} />
          ))}
          <Palm x={40} y={200} s={0.9} />
          <Palm x={360} y={205} s={0.8} />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} fill="#0d0716"><circle cx={70 + i * 38} cy={232} r="6" /><rect x={64 + i * 38} y={238} width="12" height="14" /></g>
          ))}
        </g>
      );
    case "kecak":
      return (
        <g>
          <circle cx="320" cy="150" r="40" fill="#ffcf6b" />
          <path d="M0 170 H400 V250 H0Z" fill="#2c6ea3" opacity=".6" />
          <path d="M0 190 H400 V250 H0Z" fill="#3a2418" />
          <ellipse cx="200" cy="215" rx="150" ry="26" fill="#2a1a12" />
          {Array.from({ length: 22 }, (_, i) => {
            const a = (i / 22) * Math.PI * 2;
            const x = 200 + Math.cos(a) * 130;
            const y = 215 + Math.sin(a) * 22;
            return <g key={i}><circle cx={x} cy={y - 14} r="5" fill="#1a0f0a" /><rect x={x - 5} y={y - 9} width="10" height="12" fill="#1a0f0a" /></g>;
          })}
          <path d="M200 215 q-14 -30 0 -55 q14 25 0 55Z" fill="#ff6a1a" />
          <path d="M200 215 q-7 -18 0 -34 q7 16 0 34Z" fill="#ffd166" />
          <g fill="#f2f2f2"><circle cx="160" cy="180" r="6" /><rect x="154" y="186" width="12" height="18" fill="#d94f7a" /></g>
          <g><circle cx="245" cy="178" r="7" fill="#fff" /><rect x="238" y="185" width="14" height="20" fill="#f2f2f2" /><path d="M252 190 q14 -10 10 -24" stroke="#fff" strokeWidth="3" fill="none" /></g>
        </g>
      );
    case "ceremony":
      return (
        <g>
          <path d="M0 200 H400 V250 H0Z" fill="#8b5a3c" />
          <Gate x={200} y={200} s={0.9} />
          {[90, 310].map((x) => (
            <g key={x}>
              <path d={`M${x} 200 L${x - 14} 150 Q${x} 110 ${x + 14} 150Z`} fill="#e8692c" />
              <circle cx={x - 6} cy={150} r="5" fill="#f2a516" />
              <circle cx={x + 5} cy={140} r="5" fill="#7cb342" />
              <circle cx={x} cy={125} r="5" fill="#d94f7a" />
            </g>
          ))}
          <path d="M40 40 Q200 10 360 40" stroke="#fff" strokeWidth="2" fill="none" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${60 + i * 35} ${34 - Math.sin(i / 2.5) * 8} v18 l6 -6 l6 6 v-18`} fill={i % 2 ? "#f2a516" : "#fff"} />
          ))}
        </g>
      );
    case "atv":
      return (
        <g>
          <path d="M0 140 Q120 100 220 130 T400 120 V250 H0Z" fill="#3f7d4f" />
          <Terraces y={175} color="#7cb342" />
          <path d="M310 40 C312 90 318 130 322 175" stroke="#e8f8ff" strokeWidth="18" opacity=".9" />
          <path d="M290 30 H340 V50 H290Z" fill="#3a5d3a" />
          <path d="M40 215 Q160 180 260 205 T400 195" stroke="#8a5a2b" strokeWidth="12" fill="none" />
          <g transform="translate(150 182)">
            <rect x="-18" y="-12" width="40" height="14" rx="4" fill="#e8692c" />
            <circle cx="-12" cy="6" r="9" fill="#222" />
            <circle cx="18" cy="6" r="9" fill="#222" />
            <circle cx="0" cy="-22" r="6" fill="#f2a516" />
          </g>
          <Palm x={40} y={160} s={0.8} />
        </g>
      );
    case "batur":
      return (
        <g>
          <circle cx="250" cy="120" r="34" fill="#ffd27a" />
          <path d="M60 170 L200 60 L250 90 L330 170Z" fill="#2c2440" />
          <path d="M190 68 L200 60 L212 70 L205 74Z" fill="#5a4a72" />
          <path d="M0 170 H400 V250 H0Z" fill="#3e4b7a" />
          <path d="M0 190 Q100 180 200 192 T400 186 V250 H0Z" fill="#1b2340" />
          <path d="M60 175 Q200 168 330 175" stroke="#ffd27a" strokeOpacity=".4" strokeWidth="3" />
          <g fill="#1b1530">
            <circle cx="90" cy="205" r="5" />
            <rect x="86" y="210" width="8" height="18" />
            <circle cx="108" cy="205" r="5" />
            <rect x="104" y="210" width="8" height="18" />
          </g>
        </g>
      );
    case "sea":
      return (
        <g>
          <path d="M0 110 H400 V250 H0Z" fill="#1f8fb8" />
          <path d="M260 110 L330 40 L400 110Z" fill="#5b6f8a" opacity=".7" />
          <path d="M0 150 H400 V250 H0Z" fill="#127aa3" />
          <g fill="#ff8a5c">
            <path d="M80 210 q8 -20 16 0 q-8 -6 -16 0Z" />
            <path d="M120 220 q6 -26 12 0Z" fill="#f2a516" />
          </g>
          <rect x="190" y="200" width="120" height="22" rx="4" fill="#4b5563" opacity=".7" />
          <g fill="#f2a516">
            <path d="M140 170 l14 -6 v12z" />
            <path d="M230 180 l14 -6 v12z" fill="#fff" />
            <path d="M260 165 l14 -6 v12z" />
          </g>
          <circle cx="100" cy="125" r="7" fill="#fbd34d" />
          <rect x="94" y="116" width="12" height="4" fill="#222" />
        </g>
      );
    case "river":
      return (
        <g>
          <path d="M0 0 L120 0 L80 250 L0 250Z" fill="#2f6b4c" />
          <path d="M400 0 L280 0 L320 250 L400 250Z" fill="#2f6b4c" />
          <path d="M120 0 Q200 120 80 250 H320 Q200 120 280 0Z" fill="#5fb3c9" />
          <path d="M130 150 Q200 140 270 150" stroke="#fff" strokeWidth="4" opacity=".7" fill="none" />
          <ellipse cx="200" cy="175" rx="50" ry="14" fill="#e8692c" />
          <g fill="#f2a516">
            <circle cx="175" cy="160" r="6" />
            <circle cx="200" cy="158" r="6" />
            <circle cx="225" cy="160" r="6" />
          </g>
        </g>
      );
    case "swing":
      return (
        <g>
          <Terraces y={150} color="#5f9d47" />
          <Palm x={60} y={200} s={1.1} />
          <Palm x={340} y={210} s={0.9} />
          <path d="M200 0 L230 140" stroke="#5b3b1f" strokeWidth="3" />
          <path d="M240 0 L250 140" stroke="#5b3b1f" strokeWidth="3" />
          <path d="M225 140 Q240 150 255 140" stroke="#5b3b1f" strokeWidth="5" fill="none" />
          <path d="M232 110 Q260 140 290 150 Q250 160 232 140Z" fill="#d94f7a" />
          <circle cx="240" cy="104" r="8" fill="#5b3b1f" />
        </g>
      );
    case "villa":
      return (
        <g>
          <path d="M0 150 H400 V250 H0Z" fill="#2f9a7d" />
          <rect x="40" y="165" width="320" height="70" rx="10" fill="#7fd1e0" />
          <rect x="150" y="185" width="100" height="10" rx="5" fill="#fff" opacity=".7" />
          <circle cx="180" cy="190" r="8" fill="#f2a516" />
          <circle cx="210" cy="190" r="8" fill="#e8692c" />
          <circle cx="235" cy="190" r="6" fill="#d94f7a" />
          <path d="M60 150 L130 100 L200 150Z" fill="#6b3e26" />
          <rect x="75" y="150" width="110" height="15" fill="#8b5a3c" />
          <Palm x={350} y={160} s={1} />
          {[60, 100, 300, 330].map((x, i) => (
            <circle key={i} cx={x} cy={210 + (i % 2) * 12} r="4" fill="#fff" opacity=".8" />
          ))}
        </g>
      );
    case "temple":
      return (
        <g>
          <circle cx="200" cy="90" r="40" fill="#ffe08a" opacity=".9" />
          <path d="M0 200 H400 V250 H0Z" fill="#6b4a2b" />
          <Gate x={200} y={200} s={1.1} />
          <Palm x={50} y={200} s={0.9} />
          <Palm x={350} y={200} s={0.8} />
          <path d="M175 200 V186 H225 V200" fill="#c9962b" />
        </g>
      );
    case "water":
      return (
        <g>
          <path d="M0 150 H400 V250 H0Z" fill="#4fb3b8" />
          <rect x="30" y="80" width="340" height="70" fill="#8a7a5c" />
          {[60, 110, 160, 210, 260, 310].map((x) => (
            <g key={x}>
              <rect x={x} y="95" width="14" height="14" fill="#3b2418" />
              <path d={`M${x + 7} 109 Q${x + 12} 130 ${x + 7} 155`} stroke="#e8fbff" strokeWidth="5" fill="none" />
            </g>
          ))}
          <path d="M20 80 L60 50 H340 L380 80Z" fill="#5b3b1f" />
          <circle cx="150" cy="185" r="8" fill="#5b3b1f" />
          <rect x="143" y="193" width="14" height="22" fill="#f8f2e0" />
          <circle cx="250" cy="185" r="8" fill="#5b3b1f" />
          <rect x="243" y="193" width="14" height="22" fill="#f8f2e0" />
        </g>
      );
    case "market":
      return (
        <g>
          <path d="M0 180 H400 V250 H0Z" fill="#c18d50" />
          {[20, 150, 280].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 110 L${x + 50} 80 L${x + 100} 110Z`} fill={["#e8692c", "#d94f7a", "#2f9a7d"][i]} />
              <rect x={x + 8} y="110" width="84" height="70" fill="#f7ecd7" />
              <rect x={x + 18} y="140" width="20" height="30" fill="#f2a516" />
              <rect x={x + 44} y="135" width="18" height="35" fill="#2f6b4c" />
              <rect x={x + 66} y="145" width="16" height="25" fill="#c9962b" />
            </g>
          ))}
        </g>
      );
    case "spa":
      return (
        <g>
          <path d="M0 160 H400 V250 H0Z" fill="#d9c7a7" />
          <ellipse cx="200" cy="190" rx="110" ry="32" fill="#f7f1e3" />
          <ellipse cx="200" cy="186" rx="92" ry="22" fill="#bfe6ea" />
          {[150, 175, 200, 225, 250, 185, 215].map((x, i) => (
            <g key={i} transform={`translate(${x} ${180 + (i % 3) * 5})`}>
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx="0" cy="-5" rx="3.5" ry="6" fill={i % 2 ? "#fff" : "#f7c6d4"} transform={`rotate(${r})`} />
              ))}
              <circle r="2" fill="#f2a516" />
            </g>
          ))}
          <path d="M60 160 V120 M60 120 q-8 -10 0 -20 q8 -10 0 -20" stroke="#fff" strokeWidth="2" fill="none" opacity=".7" />
          <rect x="54" y="160" width="12" height="10" fill="#8b5a3c" />
          <Palm x={350} y={165} s={0.9} />
        </g>
      );
    case "cliff":
      return (
        <g>
          <circle cx="280" cy="130" r="36" fill="#ffd27a" />
          <path d="M0 140 H400 V250 H0Z" fill="#2c6ea3" />
          <path d="M0 90 L110 100 L140 250 H0Z" fill="#5b4a3a" />
          <path d="M0 90 L110 100 L100 92 L0 80Z" fill="#3f7d4f" />
          <path d="M60 80 l6 -20 l6 20Z" fill="#3b2418" />
          <path d="M150 160 Q280 150 400 160" stroke="#ffd27a" strokeOpacity=".5" strokeWidth="3" fill="none" />
        </g>
      );
  }
}

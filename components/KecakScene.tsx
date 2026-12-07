/** Animated Kecak Ramayana scene at Uluwatu: sunset over the ocean, cliff temple, chanting circle, fire and Hanuman. */
export default function KecakScene({ className = "" }: { className?: string }) {
  const ring = (n: number, rx: number, ry: number, cy: number, scale: number, delayBase: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + 0.15;
      const x = 720 + Math.cos(a) * rx;
      const y = cy + Math.sin(a) * ry;
      return (
        <g key={`${rx}-${i}`} transform={`translate(${x} ${y}) scale(${scale})`}>
          <g className="chanter" style={{ animationDelay: `${delayBase + (i % 4) * 0.12}s` }}>
            <circle cx="0" cy="-34" r="9" fill="#5a2e1a" />
            <path d="M-11 -24 h22 v24 h-22z" fill="#6b3a22" />
            <path className="arm" d="M-10 -20 L-26 -46 M10 -20 L26 -46" stroke="#6b3a22" strokeWidth="6" strokeLinecap="round" />
            <path d="M-15 0 h30 l3 12 h-36z" fill="#f2f2f2" />
            <path d="M-15 0 h10 v6 h-10z M5 0 h10 v6 h-10z M-5 6 h10 v6 h-10z" fill="#1a0e0a" />
          </g>
        </g>
      );
    });

  return (
    <svg className={className} viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b0f2e" />
          <stop offset=".45" stopColor="#8f2d3a" />
          <stop offset=".72" stopColor="#f07a3a" />
          <stop offset="1" stopColor="#ffc56b" />
        </linearGradient>
        <radialGradient id="kFire">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset=".4" stopColor="#ffb02e" />
          <stop offset="1" stopColor="#ff5a1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="800" fill="url(#kSky)" />
      <circle className="k-sun" cx="1080" cy="420" r="70" fill="#ffe08a" />
      <rect y="440" width="1440" height="120" fill="#7a3550" opacity=".7" />
      <g opacity=".5">
        <rect className="k-glint" x="1040" y="460" width="80" height="4" rx="2" fill="#ffe08a" />
        <rect className="k-glint" x="1020" y="480" width="120" height="3" rx="2" fill="#ffe08a" style={{ animationDelay: ".7s" }} />
      </g>

      {/* Cliff + Pura Luhur Uluwatu meru silhouette */}
      <path d="M0 330 L230 350 L300 560 H0Z" fill="#2a1219" />
      <g fill="#1a0a10">
        <rect x="120" y="290" width="60" height="50" />
        <path d="M110 290 h80 l-14 -18 h-52z M118 272 h64 l-12 -16 h-40z M126 256 h48 l-10 -14 h-28z M134 242 h32 l-8 -12 h-16z" />
      </g>

      {/* Amphitheatre */}
      <path d="M0 560 Q720 470 1440 560 V800 H0Z" fill="#3a1f16" />
      <ellipse cx="720" cy="650" rx="470" ry="110" fill="#2a160f" />

      {/* Outer & inner chanting circles (back half first) */}
      {ring(26, 400, 92, 650, 1.05, 0)}
      {ring(18, 280, 62, 650, 0.95, 0.2)}

      {/* Fire */}
      <circle className="k-glow" cx="720" cy="630" r="150" fill="url(#kFire)" />
      <g className="flame" style={{ transformOrigin: "720px 660px" }}>
        <path d="M720 660 C680 620 700 580 720 530 C740 580 760 620 720 660Z" fill="#ff6a1a" />
        <path d="M720 660 C700 635 708 605 720 575 C732 605 740 635 720 660Z" fill="#ffd166" />
      </g>
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} className="ember" cx={700 + (i * 7) % 40} cy="600" r="3" fill="#ffcf6b" style={{ animationDelay: `${i * 0.35}s`, ["--ex" as string]: `${(i % 2 ? 1 : -1) * (10 + i * 4)}px` }} />
      ))}

      {/* Sita (left) and Hanuman (right) */}
      <g transform="translate(600 610)">
        <circle cx="0" cy="-60" r="11" fill="#f0c9a0" />
        <path d="M-8 -74 l8 -14 l8 14z" fill="#f2a516" />
        <path d="M-16 -48 h32 l10 58 h-52z" fill="#d94f7a" />
        <path d="M-16 -40 h32 v6 h-32z" fill="#f2a516" />
      </g>
      <g className="hanuman" transform="translate(850 610)">
        <circle cx="0" cy="-62" r="13" fill="#f5f5f5" />
        <circle cx="-4" cy="-64" r="2" fill="#222" />
        <circle cx="5" cy="-64" r="2" fill="#222" />
        <path d="M-14 -48 h28 v40 h-28z" fill="#f5f5f5" />
        <path d="M-14 -10 h12 v22 h-10z M2 -10 h12 l-2 22 h-10z" fill="#f2a516" />
        <path className="h-tail" d="M14 -20 C40 -30 44 -60 30 -80" stroke="#f5f5f5" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M-14 -44 L-36 -70" stroke="#f5f5f5" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Front half of circles */}
      <g>{ring(10, 160, 36, 690, 1.1, 0.4)}</g>

      {/* Chant text */}
      <g fontFamily="Georgia, serif" fontWeight="700" fill="#ffe7b0">
        <text className="cak" x="300" y="190" fontSize="44">cak</text>
        <text className="cak" x="1150" y="230" fontSize="36" style={{ animationDelay: ".3s" }}>cak</text>
        <text className="cak" x="520" y="120" fontSize="30" style={{ animationDelay: ".6s" }}>cak</text>
        <text className="cak" x="900" y="140" fontSize="40" style={{ animationDelay: ".9s" }}>cak</text>
      </g>
    </svg>
  );
}

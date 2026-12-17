import { CarBody } from "./Art";

// Full-bleed illustrated hero background: sky, hills, road and a car driving slowly.
// Replaced automatically by real photos if you add them to public/images/hero/.
const SKY = [
  { top: "#1a0807", mid: "#a31510", bot: "#ffb067", sun: "#ffd9a0", stars: false },
  { top: "#0b1128", mid: "#34477f", bot: "#f0a98a", sun: "#ffe6c9", stars: false },
  { top: "#04050a", mid: "#151833", bot: "#5a1a14", sun: "#cfd6ff", stars: true },
  { top: "#10121a", mid: "#5b3b3e", bot: "#f4cfa4", sun: "#fff1d6", stars: false },
];

export default function Scene({ variant = 0, color, body }) {
  const k = SKY[variant % SKY.length];
  const id = "sc" + variant;
  return (
    <svg className="scene" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={id + "-sky"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={k.top} /><stop offset="0.55" stopColor={k.mid} /><stop offset="1" stopColor={k.bot} />
        </linearGradient>
        <linearGradient id={id + "-road"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1e23" /><stop offset="1" stopColor="#0a0a0c" />
        </linearGradient>
        <radialGradient id={id + "-sun"} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={k.sun} stopOpacity="1" /><stop offset="1" stopColor={k.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill={`url(#${id}-sky)`} />
      {k.stars && Array.from({ length: 60 }, (_, i) => (
        <circle key={i} cx={(i * 337) % 1920} cy={(i * 151) % 520} r={(i % 3) + 0.8} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />
      ))}
      <circle cx="1380" cy="560" r="300" fill={`url(#${id}-sun)`} />
      <circle cx="1380" cy="560" r="70" fill={k.sun} opacity="0.9" />
      <g className="sc-far">
        <path d="M-200 700 L100 560 L300 650 L560 520 L820 660 L1080 540 L1340 680 L1620 560 L1900 660 L2200 580 L2200 800 L-200 800 Z" fill="#000" opacity="0.28" />
      </g>
      <g className="sc-near">
        <path d="M-200 760 L120 650 L380 730 L700 620 L980 740 L1260 650 L1560 745 L1860 640 L2200 740 L2200 840 L-200 840 Z" fill="#06070a" opacity="0.7" />
      </g>
      <rect y="800" width="1920" height="280" fill={`url(#${id}-road)`} />
      <rect y="796" width="1920" height="6" fill="#fff" opacity="0.18" />
      <line x1="-100" y1="970" x2="2100" y2="970" stroke="#f4f4f4" strokeWidth="8" strokeDasharray="90 70" opacity="0.55" className="sc-lane" />
      <g className="sc-car">
        <g transform="translate(1090 330) scale(1.18)">
          <ellipse cx="400" cy="392" rx="340" ry="16" fill="#000" opacity="0.55" />
          <CarBody color={color} body={body} />
        </g>
      </g>
    </svg>
  );
}

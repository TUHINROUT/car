// Original, generated placeholder artwork (SVG). Used only when a listing has fewer than 7 real photos.
// Add real photos to public/images and list them in the "images" array of the listing.

export const VEHICLE_VIEWS = ["Front", "Side", "Rear", "Interior", "Engine bay", "Wheel", "Underbody"];
export const PART_VIEWS = ["Front", "Back", "Left side", "Right side", "Part number", "Close-up", "Fitment"];

const COLOURS = {
  silver: "#aab0b8", white: "#e9ecef", black: "#2b2d31", grey: "#6f757d", red: "#b3201a",
  blue: "#27518f", gold: "#b89a52", green: "#2f6b4a", orange: "#c8661c",
};
const paint = (c) => COLOURS[String(c || "").toLowerCase()] || "#8b9099";

const SIDE = {
  Sedan: "M110 330 L128 292 Q150 272 215 264 L292 202 Q312 186 352 184 L520 184 Q560 186 590 216 L640 264 Q700 272 716 302 L726 330 Z",
  Hatchback: "M115 330 L130 288 Q150 270 215 262 L285 196 Q305 182 345 182 L560 182 Q600 184 625 222 L650 262 Q705 272 716 304 L724 330 Z",
  Ute: "M90 330 L100 282 L132 268 L330 262 L392 196 Q408 182 438 182 L500 182 Q520 184 536 206 L562 262 L728 262 L732 330 Z",
  "4WD": "M105 330 L112 270 Q118 250 150 246 L250 240 L300 180 Q315 166 350 166 L600 166 Q630 168 640 195 L668 246 Q715 252 722 282 L728 330 Z",
};

function Stage({ children, label, tag }) {
  return (
    <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={label} className="art">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b1d22" /><stop offset="1" stopColor="#3a0f0c" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dff0fb" stopOpacity="0.9" /><stop offset="1" stopColor="#6d8ea6" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.9" r="0.7">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)" />
      <rect width="800" height="500" fill="url(#glow)" />
      <ellipse cx="400" cy="392" rx="300" ry="18" fill="#000" opacity="0.35" />
      {children}
      <text x="24" y="38" fill="#fff" opacity="0.8" fontSize="20" fontWeight="700" fontFamily="sans-serif">{tag}</text>
    </svg>
  );
}

function Wheel({ cx, cy, r = 48 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#0e0f11" />
      <circle cx={cx} cy={cy} r={r * 0.62} fill="#c9ccd1" />
      <circle cx={cx} cy={cy} r={r * 0.2} fill="#2b2d31" />
      {[0, 72, 144, 216, 288].map((a) => (
        <rect key={a} x={cx - 3} y={cy - r * 0.6} width="6" height={r * 0.4} fill="#6b7078" transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
    </g>
  );
}

const WINDOWS = {
  Sedan: ["M300 258 L330 205 Q340 193 360 192 L430 192 L430 258 Z", "M442 192 L515 192 Q545 196 570 258 L442 258 Z"],
  Hatchback: ["M296 258 L322 204 Q334 192 356 192 L430 192 L430 258 Z", "M442 192 L560 192 Q590 196 612 258 L442 258 Z"],
  Ute: ["M345 258 L398 200 Q408 192 430 192 L452 192 L452 258 Z", "M464 192 L500 192 Q514 194 524 210 L545 258 L464 258 Z"],
  "4WD": ["M262 244 L300 182 Q310 174 340 174 L420 174 L420 244 Z", "M432 174 L520 174 L520 244 L432 244 Z", "M532 174 L590 174 Q620 176 632 244 L532 244 Z"],
};
const WHEELS = { Sedan: [215, 610], Hatchback: [215, 610], Ute: [215, 615], "4WD": [225, 615] };

// Reusable detailed side-view car (800x500 coordinate space).
export function CarBody({ color, body = "Sedan" }) {
  const c = paint(color);
  const b = SIDE[body] ? body : "Sedan";
  const [w1, w2] = WHEELS[b];
  return (
    <g>
      <path d={SIDE[b]} fill={c} />
      <path d={SIDE[b]} fill="url(#shade)" />
      {b === "Ute" && <path d="M562 262 L728 262 L730 292 L562 292 Z" fill="#000" opacity="0.22" />}
      {WINDOWS[b].map((d, i) => <path key={i} d={d} fill="url(#glass)" />)}
      <path d="M118 296 L724 296" stroke="#fff" strokeOpacity="0.28" strokeWidth="2" fill="none" />
      <path d="M445 192 L445 318" stroke="#000" strokeOpacity="0.28" strokeWidth="2" fill="none" />
      <rect x="402" y="262" width="26" height="6" rx="3" fill="#000" opacity="0.4" />
      <rect x="470" y="262" width="26" height="6" rx="3" fill="#000" opacity="0.4" />
      <rect x="112" y="300" width="26" height="12" rx="4" fill="#fff3c4" />
      <rect x="706" y="298" width="20" height="12" rx="4" fill="#ff5a4d" />
      <rect x="96" y="318" width="640" height="14" rx="6" fill="#0c0d0f" opacity="0.55" />
      <circle cx={w1} cy={335} r={58} fill="#0a0a0c" />
      <circle cx={w2} cy={335} r={58} fill="#0a0a0c" />
      <Wheel cx={w1} cy={335} /><Wheel cx={w2} cy={335} />
    </g>
  );
}

export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dff0fb" stopOpacity="0.9" /><stop offset="1" stopColor="#6d8ea6" stopOpacity="0.85" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function VehicleArt({ view, color, body = "Sedan", label }) {
  const c = paint(color);
  const tag = view;
  const aria = `${label || "Vehicle"} - ${view}`;
  if (view === "Side") {
    return (
      <Stage label={aria} tag={tag}>
        <CarBody color={color} body={body} />
      </Stage>
    );
  }
  if (view === "Front") {
    return (
      <Stage label={aria} tag={tag}>
        <rect x="190" y="150" width="420" height="190" rx="40" fill={c} />
        <path d="M235 150 L270 95 L530 95 L565 150 Z" fill={c} />
        <path d="M280 145 L300 105 L500 105 L520 145 Z" fill="#cfe3f1" opacity="0.75" />
        <rect x="215" y="215" width="95" height="38" rx="16" fill="#ffe9a8" />
        <rect x="490" y="215" width="95" height="38" rx="16" fill="#ffe9a8" />
        <rect x="335" y="225" width="130" height="50" rx="8" fill="#16171a" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={345} y={233 + i * 10} width="110" height="4" fill="#555a62" />)}
        <rect x="215" y="310" width="370" height="26" rx="10" fill="#1a1b1e" />
        <rect x="165" y="300" width="50" height="62" rx="10" fill="#0e0f11" /><rect x="585" y="300" width="50" height="62" rx="10" fill="#0e0f11" />
      </Stage>
    );
  }
  if (view === "Rear") {
    return (
      <Stage label={aria} tag={tag}>
        <rect x="190" y="150" width="420" height="190" rx="40" fill={c} />
        <path d="M240 150 L275 100 L525 100 L560 150 Z" fill={c} />
        <path d="M285 145 L303 108 L497 108 L515 145 Z" fill="#cfe3f1" opacity="0.6" />
        <rect x="205" y="200" width="70" height="60" rx="12" fill="#ff5a4d" />
        <rect x="525" y="200" width="70" height="60" rx="12" fill="#ff5a4d" />
        <rect x="350" y="250" width="100" height="36" rx="6" fill="#e9ecef" />
        <rect x="215" y="312" width="370" height="24" rx="10" fill="#1a1b1e" />
        <rect x="165" y="300" width="50" height="62" rx="10" fill="#0e0f11" /><rect x="585" y="300" width="50" height="62" rx="10" fill="#0e0f11" />
      </Stage>
    );
  }
  if (view === "Interior") {
    return (
      <Stage label={aria} tag={tag}>
        <rect x="80" y="110" width="640" height="110" rx="30" fill="#25272c" />
        <circle cx="280" cy="260" r="78" fill="none" stroke="#111" strokeWidth="18" />
        <circle cx="280" cy="260" r="20" fill="#111" />
        <rect x="270" y="260" width="20" height="78" fill="#111" />
        <rect x="360" y="130" width="160" height="70" rx="10" fill="#0e1014" />
        <circle cx="610" cy="165" r="30" fill="#0e1014" /><circle cx="560" cy="165" r="22" fill="#0e1014" />
        <rect x="120" y="350" width="170" height="40" rx="16" fill="#3b3e44" />
        <rect x="520" y="350" width="170" height="40" rx="16" fill="#3b3e44" />
      </Stage>
    );
  }
  if (view === "Engine bay") {
    return (
      <Stage label={aria} tag={tag}>
        <rect x="120" y="110" width="560" height="260" rx="20" fill="#14161a" stroke="#3a3d44" strokeWidth="4" />
        <rect x="280" y="160" width="240" height="130" rx="12" fill="#6b7078" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={300 + i * 56} y={140} width="40" height="30" rx="6" fill="#a31510" />)}
        <circle cx="200" cy="230" r="46" fill="#2b2d31" stroke="#6b7078" strokeWidth="6" />
        <rect x="560" y="150" width="90" height="170" rx="8" fill="#2b2d31" />
        <rect x="140" y="320" width="150" height="34" rx="8" fill="#1f5ea8" />
      </Stage>
    );
  }
  if (view === "Wheel") {
    return (
      <Stage label={aria} tag={tag}>
        <circle cx="400" cy="230" r="170" fill="#0e0f11" />
        <circle cx="400" cy="230" r="105" fill="#c9ccd1" />
        <circle cx="400" cy="230" r="30" fill="#2b2d31" />
        {[0, 72, 144, 216, 288].map((a) => <rect key={a} x="388" y="130" width="24" height="70" rx="8" fill="#6b7078" transform={`rotate(${a} 400 230)`} />)}
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="400" cy="178" r="7" fill="#2b2d31" transform={`rotate(${a + 36} 400 230)`} />)}
      </Stage>
    );
  }
  return (
    <Stage label={aria} tag={tag}>
      <rect x="150" y="160" width="500" height="190" rx="14" fill="#16171a" stroke="#3a3d44" strokeWidth="4" />
      <rect x="170" y="240" width="460" height="22" rx="8" fill="#6b7078" />
      <rect x="360" y="190" width="80" height="140" rx="16" fill="#2b2d31" />
      <rect x="200" y="280" width="140" height="40" rx="10" fill="#3b3e44" />
      <circle cx="210" cy="215" r="26" fill="#0e0f11" /><circle cx="590" cy="215" r="26" fill="#0e0f11" />
      <circle cx="210" cy="305" r="26" fill="#0e0f11" /><circle cx="590" cy="305" r="26" fill="#0e0f11" />
    </Stage>
  );
}

const VARIANTS = [
  { r: 0, s: 1, f: 1 }, { r: 180, s: 0.95, f: 1 }, { r: -14, s: 1, f: 1 },
  { r: 14, s: 1, f: -1 }, { r: 0, s: 0.55, f: 1 }, { r: 0, s: 1.5, f: 1 }, { r: -35, s: 0.85, f: 1 },
];

export function PartArt({ view, index = 0, icon = "⚙️", label }) {
  const v = VARIANTS[index % VARIANTS.length];
  const aria = `${label || "Part"} - ${view}`;
  return (
    <Stage label={aria} tag={view}>
      <circle cx="400" cy="230" r="150" fill="#ffffff" opacity="0.06" />
      <circle cx="400" cy="230" r="110" fill="#ffffff" opacity="0.06" />
      <g transform={`translate(400 250) rotate(${v.r}) scale(${v.s * v.f} ${v.s})`}>
        <text textAnchor="middle" fontSize="190" fontFamily="'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif">{icon}</text>
      </g>
      {view === "Part number" && (
        <g>
          <rect x="270" y="360" width="260" height="46" rx="8" fill="#fff" opacity="0.92" />
          <text x="400" y="391" textAnchor="middle" fontSize="22" fontWeight="700" fill="#15171a" fontFamily="monospace">PN-0000-0000</text>
        </g>
      )}
    </Stage>
  );
}

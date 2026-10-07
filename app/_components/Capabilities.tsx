import Reveal from "./Reveal";

/* Isometric wireframe figures in the spirit of Linear's FIG drawings. */
const stroke = { fill: "none", stroke: "rgba(255,255,255,0.28)", strokeWidth: 1 } as const;
const faint = { fill: "none", stroke: "rgba(255,255,255,0.12)", strokeWidth: 1 } as const;

const iso = (cx: number, cy: number, w: number, h: number) =>
  `${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`;

function FigLayers() {
  // Stacked network layers
  return (
    <svg viewBox="0 0 240 200" className="h-full w-full">
      {[150, 128, 106, 84, 62].map((y, i) => (
        <polygon key={y} points={iso(120, y, 78, 42)} {...(i === 4 ? stroke : faint)} />
      ))}
      {[0, 1, 2].map((i) => (
        <polygon key={i} points={iso(120, 62, 52 - i * 16, 28 - i * 8.6)} {...stroke} />
      ))}
      {[-78, 78].map((dx) => (
        <line key={dx} x1={120 + dx} y1={62} x2={120 + dx} y2={150} {...faint} />
      ))}
      <line x1={120} y1={104} x2={120} y2={192} {...faint} />
    </svg>
  );
}

function FigWindows() {
  // Three app windows standing in isometric space
  return (
    <svg viewBox="0 0 240 200" className="h-full w-full">
      {[0, 1, 2].map((i) => {
        const tx = 42 + i * 34;
        const ty = 40 + i * 20;
        return (
          <g key={i} transform={`matrix(0.866 0.5 0 1 ${tx} ${ty})`}>
            <rect x="0" y="0" width="110" height="78" rx="4" {...(i === 2 ? stroke : faint)} />
            <line x1="0" y1="14" x2="110" y2="14" {...(i === 2 ? stroke : faint)} />
            {i === 2 && (
              <>
                <circle cx="8" cy="7" r="2" {...stroke} />
                <circle cx="15" cy="7" r="2" {...stroke} />
                <rect x="10" y="24" width="40" height="44" rx="2" {...stroke} />
                <line x1="58" y1="28" x2="98" y2="28" {...stroke} />
                <line x1="58" y1="38" x2="88" y2="38" {...stroke} />
                <line x1="58" y1="48" x2="94" y2="48" {...stroke} />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function FigHex() {
  // Hexagonal prism — a ring from organic chemistry, extruded
  const hex = (cy: number) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (Math.PI / 3) * k;
      return [120 + 70 * Math.cos(a), cy + 38 * Math.sin(a)] as const;
    });
  const top = hex(78);
  const bottom = hex(138);
  return (
    <svg viewBox="0 0 240 200" className="h-full w-full">
      <polygon points={bottom.map((p) => p.join(",")).join(" ")} {...faint} />
      {top.map((p, k) => (
        <line key={k} x1={p[0]} y1={p[1]} x2={bottom[k][0]} y2={bottom[k][1]} {...(k < 3 ? stroke : faint)} />
      ))}
      <polygon points={top.map((p) => p.join(",")).join(" ")} {...stroke} />
      <polygon points={hex(78).map(([x, y]) => `${120 + (x - 120) * 0.62},${78 + (y - 78) * 0.62}`).join(" ")} {...faint} />
    </svg>
  );
}

const items = [
  {
    fig: "FIG 1.0",
    href: "#ml",
    title: "Machine learning",
    body: "Model serving, multi-tier caching and whole-slide image pipelines.",
    Art: FigLayers,
  },
  {
    fig: "FIG 2.0",
    href: "#fullstack",
    title: "Full-stack",
    body: "Real-time platforms on Next.js and Firebase, used by thousands.",
    Art: FigWindows,
  },
  {
    fig: "FIG 3.0",
    href: "#medicine",
    title: "Medicine & science",
    body: "M.D. candidate at Siriraj. National silver medal in chemistry.",
    Art: FigHex,
  },
];

export default function Capabilities() {
  return (
    <Reveal as="section" className="shell pb-[18vh]" id="capabilities">
      <ul className="grid border-y border-hair md:grid-cols-3">
        {items.map(({ fig, href, title, body, Art }, i) => (
          <li
            key={fig}
            data-reveal
            className={`border-hair ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""}`}
          >
            <a href={href} className="group block px-1 py-8 md:px-8 md:py-10">
              <p className="fig">{fig}</p>
              <div className="mx-auto mt-6 aspect-[6/5] max-w-[260px] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5">
                <Art />
              </div>
              <h3 className="mt-6 text-[15px] font-medium">{title}</h3>
              <p className="mt-1.5 max-w-[30ch] text-[15px] leading-relaxed text-fg-2">{body}</p>
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

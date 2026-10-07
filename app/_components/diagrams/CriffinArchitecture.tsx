const MONO = "var(--font-geist-mono), ui-monospace, monospace";
const STROKE = "#55534e";
const ACCENT = "#e5492d";

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  size: number;
  secondary?: boolean;
  accent?: boolean;
};

function Box({ x, y, w, h, lines, size, secondary, accent }: BoxProps) {
  const lh = size + 4;
  const startY = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        fill="#161615"
        stroke={accent ? ACCENT : "#3a3a37"}
        strokeWidth={1}
      />
      {lines.map((t, i) => (
        <text
          key={t}
          x={x + w / 2}
          y={startY + i * lh}
          textAnchor="middle"
          fontSize={size}
          fontFamily={MONO}
          fill={i > 0 || secondary ? "#8c8880" : "#cfcac0"}
        >
          {t}
        </text>
      ))}
    </g>
  );
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`${id}-g`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0.5 7 4 0 7.5" fill="none" stroke={STROKE} strokeWidth="1" />
      </marker>
      <marker id={`${id}-a`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0.5 7 4 0 7.5" fill="none" stroke={ACCENT} strokeWidth="1" />
      </marker>
    </defs>
  );
}

function Desktop() {
  const g = (id: string) => `url(#${id}-g)`;
  const a = (id: string) => `url(#${id}-a)`;
  return (
    <svg
      viewBox="0 0 720 320"
      width="100%"
      role="img"
      aria-label="Architecture: client to NGINX to FastAPI with SQLite job state, a three-tier cache of Redis, local SSD and tensor embeddings, then CONCH on GPU. Cache hits skip the forward pass. WSI patches stream from NFS into the pipeline."
      className="hidden h-auto w-full sm:block"
    >
      <Defs id="cd" />
      <Box x={10} y={80} w={84} h={40} lines={["Client"]} size={12} />
      <Box x={128} y={80} w={84} h={40} lines={["NGINX"]} size={12} />
      <Box x={246} y={72} w={132} h={56} lines={["FastAPI", "job state: SQLite"]} size={12} />
      <line x1={94} y1={100} x2={128} y2={100} stroke={STROKE} markerEnd={g("cd")} />
      <line x1={212} y1={100} x2={246} y2={100} stroke={STROKE} markerEnd={g("cd")} />

      <Box x={430} y={24} w={170} h={36} lines={["L1 Redis"]} size={12} accent />
      <Box x={430} y={78} w={170} h={36} lines={["L2 Local SSD"]} size={12} />
      <Box x={430} y={132} w={170} h={36} lines={["L3 Embeddings (.pt)"]} size={11} />
      <line x1={515} y1={60} x2={515} y2={78} stroke={STROKE} />
      <line x1={515} y1={114} x2={515} y2={132} stroke={STROKE} />

      {/* cache hit path */}
      <path d="M378 90 H404 V42 H430" fill="none" stroke={ACCENT} strokeWidth={1.5} markerEnd={a("cd")} />
      <text x={430} y={192} fontSize={11} fontFamily={MONO} fill={ACCENT}>
        cache hit → skip forward pass
      </text>

      {/* miss path to model */}
      <Box x={636} y={80} w={74} h={40} lines={["CONCH", "GPU"]} size={11} />
      <path d="M600 150 H618 V100 H636" fill="none" stroke={STROKE} markerEnd={g("cd")} />
      <text x={606} y={168} fontSize={11} fontFamily={MONO} fill="#8c8880">
        miss
      </text>

      {/* NFS */}
      <Box x={430} y={246} w={170} h={40} lines={["NFS · WSI store"]} size={12} />
      <path d="M600 266 H673 V120" fill="none" stroke={STROKE} strokeDasharray="4 4" markerEnd={g("cd")} />
      <text x={640} y={252} textAnchor="middle" fontSize={11} fontFamily={MONO} fill="#8c8880">
        patches
      </text>
      <text x={710} y={308} textAnchor="end" fontSize={11} fontFamily={MONO} fill={ACCENT}>
        profiled + batch-tuned
      </text>
    </svg>
  );
}

function Mobile() {
  const g = (id: string) => `url(#${id}-g)`;
  const a = (id: string) => `url(#${id}-a)`;
  return (
    <svg
      viewBox="0 0 300 530"
      width="100%"
      role="img"
      aria-label="Architecture: client to NGINX to FastAPI with SQLite job state, a three-tier cache of Redis, local SSD and tensor embeddings, then CONCH on GPU. Cache hits skip the forward pass. WSI patches stream from NFS into the pipeline."
      className="block h-auto w-full sm:hidden"
    >
      <Defs id="cm" />
      <Box x={30} y={8} w={200} h={32} lines={["Client"]} size={12} />
      <Box x={30} y={62} w={200} h={32} lines={["NGINX"]} size={12} />
      <Box x={30} y={116} w={200} h={46} lines={["FastAPI", "job state: SQLite"]} size={12} />
      <line x1={130} y1={40} x2={130} y2={62} stroke={STROKE} markerEnd={g("cm")} />
      <line x1={130} y1={94} x2={130} y2={116} stroke={STROKE} markerEnd={g("cm")} />

      <Box x={30} y={232} w={200} h={32} lines={["L1 Redis"]} size={12} accent />
      <Box x={30} y={272} w={200} h={32} lines={["L2 Local SSD"]} size={12} />
      <Box x={30} y={312} w={200} h={32} lines={["L3 Tensor emb. (.pt)"]} size={12} />

      <path d="M50 162 V232" fill="none" stroke={ACCENT} strokeWidth={1.5} markerEnd={a("cm")} />
      <text x={62} y={202} fontSize={11} fontFamily={MONO} fill={ACCENT}>
        <tspan x={62} dy={0}>cache hit →</tspan>
        <tspan x={62} dy={14}>skip forward pass</tspan>
      </text>

      <Box x={30} y={384} w={200} h={36} lines={["CONCH · GPU"]} size={12} />
      <line x1={130} y1={344} x2={130} y2={384} stroke={STROKE} markerEnd={g("cm")} />
      <text x={140} y={368} fontSize={11} fontFamily={MONO} fill="#8c8880">
        miss
      </text>

      <Box x={30} y={460} w={200} h={36} lines={["NFS · WSI store"]} size={12} />
      <path d="M230 478 H262 V402 H230" fill="none" stroke={STROKE} strokeDasharray="4 4" markerEnd={g("cm")} />
      <text x={130} y={446} textAnchor="middle" fontSize={11} fontFamily={MONO} fill="#8c8880">
        patches ↑
      </text>
      <text x={130} y={520} textAnchor="middle" fontSize={11} fontFamily={MONO} fill={ACCENT}>
        profiled + batch-tuned
      </text>
    </svg>
  );
}

export default function CriffinArchitecture({ className = "" }: { className?: string }) {
  return (
    <figure className={`m-0 rounded-[8px] border border-stage-line bg-stage p-5 sm:p-8 ${className}`}>
      <figcaption className="label mb-5 text-ink-3 sm:mb-7">FIG. 01 — SERVING ARCHITECTURE</figcaption>
      <Desktop />
      <Mobile />
    </figure>
  );
}

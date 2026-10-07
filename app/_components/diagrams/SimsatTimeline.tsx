const MONO = "var(--font-geist-mono), ui-monospace, monospace";
const STROKE = "#55534e";
const ACCENT = "#e5492d";
const PRIMARY = "#cfcac0";
const SECONDARY = "#8c8880";

// Illustrative minutes (0-90)
const SAVES = [3, 6, 9, 12, 16, 19, 23, 27, 31, 37, 41, 44, 48, 52, 55, 58, 66, 70, 73, 77, 80, 83];
const FLAGS = [
  { m: 34, label: "tab switch · 4s" },
  { m: 61, label: "tab switch · 12s" },
];

function Desktop() {
  const x0 = 30;
  const span = 660;
  const X = (m: number) => x0 + (m / 90) * span;
  const y = 112;
  return (
    <svg
      viewBox="0 0 720 320"
      width="100%"
      role="img"
      aria-label="Illustrative timeline of one examinee's 90-minute session: signed in at the start, periodic answer saves, two tab-switch flags of 4 and 12 seconds, then submission. Below, multiple-choice is auto-graded and short answers are partially auto-graded then passed to a reviewer."
      className="hidden h-auto w-full sm:block"
    >
      <line x1={x0} y1={y} x2={x0 + span} y2={y} stroke={STROKE} />
      {[0, 15, 30, 45, 60, 75, 90].map((m) => (
        <g key={m}>
          <line x1={X(m)} y1={y - 5} x2={X(m)} y2={y + 5} stroke={STROKE} />
          <text
            x={X(m)}
            y={y + 26}
            textAnchor={m === 0 ? "start" : m === 90 ? "end" : "middle"}
            fontSize={11}
            fontFamily={MONO}
            fill={SECONDARY}
          >
            {`${String(m).padStart(2, "0")}:00`}
          </text>
        </g>
      ))}
      {SAVES.map((m) => (
        <circle key={m} cx={X(m)} cy={y} r={2} fill="#55534e" />
      ))}

      {/* signed in */}
      <circle cx={X(0)} cy={y} r={5} fill="#161615" stroke={PRIMARY} />
      <text x={x0} y={y - 24} fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        signed in
      </text>

      {/* flags */}
      {FLAGS.map((f) => (
        <g key={f.m}>
          <line x1={X(f.m)} y1={y} x2={X(f.m)} y2={y - 36} stroke={ACCENT} />
          <path d={`M${X(f.m)} ${y - 12} l6 6 -6 6 -6 -6z`} fill={ACCENT} />
          <text x={X(f.m)} y={y - 46} textAnchor="middle" fontSize={12} fontFamily={MONO} fill={ACCENT}>
            {f.label}
          </text>
        </g>
      ))}

      {/* submitted */}
      <circle cx={X(86)} cy={y} r={5} fill={PRIMARY} />
      <text x={x0 + span} y={y - 24} textAnchor="end" fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        submitted
      </text>

      {/* grading strip */}
      <rect x={30} y={192} width={660} height={96} rx={4} fill="#161615" stroke="#3a3a37" />
      <text x={50} y={216} fontSize={11} fontFamily={MONO} fill={SECONDARY}>
        GRADING
      </text>
      <text x={50} y={246} fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        MCQ
      </text>
      <text x={230} y={246} fontSize={12} fontFamily={MONO} fill={SECONDARY}>
        auto-graded ✓
      </text>
      <text x={50} y={272} fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        Short answer
      </text>
      <text x={230} y={272} fontSize={12} fontFamily={MONO} fill={SECONDARY}>
        partial auto-grade → reviewer
      </text>
    </svg>
  );
}

function Mobile() {
  const x = 64;
  const Y = (m: number) => 20 + (m / 90) * 310;
  return (
    <svg
      viewBox="0 0 300 480"
      width="100%"
      role="img"
      aria-label="Illustrative timeline of one examinee's 90-minute session: signed in at the start, periodic answer saves, two tab-switch flags of 4 and 12 seconds, then submission. Below, multiple-choice is auto-graded and short answers are partially auto-graded then passed to a reviewer."
      className="block h-auto w-full sm:hidden"
    >
      <line x1={x} y1={Y(0)} x2={x} y2={Y(90)} stroke={STROKE} />
      {[0, 30, 60, 90].map((m) => (
        <g key={m}>
          <line x1={x - 5} y1={Y(m)} x2={x + 5} y2={Y(m)} stroke={STROKE} />
          <text x={x - 12} y={Y(m) + 4} textAnchor="end" fontSize={11} fontFamily={MONO} fill={SECONDARY}>
            {`${String(m).padStart(2, "0")}:00`}
          </text>
        </g>
      ))}
      {SAVES.map((m) => (
        <circle key={m} cx={x} cy={Y(m)} r={2} fill="#55534e" />
      ))}
      <circle cx={x} cy={Y(0)} r={5} fill="#161615" stroke={PRIMARY} />
      <text x={x + 16} y={Y(0) + 4} fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        signed in
      </text>
      {FLAGS.map((f) => (
        <g key={f.m}>
          <line x1={x} y1={Y(f.m)} x2={x + 22} y2={Y(f.m)} stroke={ACCENT} />
          <path d={`M${x} ${Y(f.m) - 6} l6 6 -6 6 -6 -6z`} fill={ACCENT} />
          <text x={x + 30} y={Y(f.m) + 4} fontSize={12} fontFamily={MONO} fill={ACCENT}>
            {f.label}
          </text>
        </g>
      ))}
      <circle cx={x} cy={Y(86)} r={5} fill={PRIMARY} />
      <text x={x + 16} y={Y(86) + 4} fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        submitted
      </text>

      <rect x={10} y={368} width={280} height={100} rx={4} fill="#161615" stroke="#3a3a37" />
      <text x={26} y={388} fontSize={11} fontFamily={MONO} fill={SECONDARY}>
        GRADING
      </text>
      <text x={26} y={414} fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        MCQ
      </text>
      <text x={110} y={414} fontSize={12} fontFamily={MONO} fill={SECONDARY}>
        auto-graded ✓
      </text>
      <text x={26} y={440} fontSize={12} fontFamily={MONO} fill={PRIMARY}>
        Short answer
      </text>
      <text x={26} y={458} fontSize={12} fontFamily={MONO} fill={SECONDARY}>
        partial auto-grade → reviewer
      </text>
    </svg>
  );
}

export default function SimsatTimeline({ className = "" }: { className?: string }) {
  return (
    <figure className={`m-0 rounded-[8px] border border-stage-line bg-stage p-5 sm:p-8 ${className}`}>
      <figcaption className="label mb-5 text-ink-3 sm:mb-7">
        FIG. 02 — SUBMISSION TIMELINE MONITOR (ILLUSTRATIVE)
      </figcaption>
      <Desktop />
      <Mobile />
    </figure>
  );
}

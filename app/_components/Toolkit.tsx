import Reveal from "./Reveal";

const columns = [
  {
    title: "Languages & frameworks",
    items: ["Python", "PyTorch", "TypeScript", "JavaScript", "Next.js", "FastAPI", "SQL", "C/C++ (basic)"],
  },
  {
    title: "Infrastructure & data",
    items: ["Firebase", "Redis", "MongoDB", "NGINX", "SQLite", "Linux / Bash", "Git"],
  },
  {
    title: "Applied ML",
    items: [
      "Vision Transformers (ViT)",
      "Whole-slide image processing",
      "Vision–language model serving",
      "Embedding caching",
    ],
  },
];

export default function Toolkit() {
  return (
    <section id="toolkit" className="shell pb-24">
      <div className="border-t border-line pt-10">
        <Reveal>
          <p className="label text-ink-3">§ 05 — Toolkit</p>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <h3 className="label border-b border-line pb-3 text-ink-3">{c.title}</h3>
              <ul className="mt-3 text-lg leading-loose text-ink">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

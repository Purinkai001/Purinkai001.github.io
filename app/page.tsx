import { existsSync } from "node:fs";
import path from "node:path";

import Nav from "./_components/Nav";
import Hero from "./_components/Hero";
import Statement from "./_components/Statement";
import Capabilities from "./_components/Capabilities";
import ChapterML from "./_components/ChapterML";

// Rendered at build time; the résumé button only appears once public/resume.pdf exists.
const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

export default function Home() {
  return (
    <>
      <Nav hasResume={hasResume} />
      <main>
        <Hero />
        <Statement />
        <Capabilities />
        <ChapterML />
        {/* Prototype ends here: 2.0 Full-stack, 3.0 Medicine & science and Contact follow once approved. */}
        <div className="shell pb-32">
          <p className="fig">Prototype — 2.0 Full-stack · 3.0 Medicine & science · Contact to follow</p>
        </div>
      </main>
    </>
  );
}

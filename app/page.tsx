import { existsSync } from "node:fs";
import path from "node:path";

import Nav from "./_components/Nav";
import Hero from "./_components/Hero";
import ProofStrip from "./_components/ProofStrip";
import WorkIndex from "./_components/WorkIndex";
import FeatureCase from "./_components/FeatureCase";
import MoreWork from "./_components/MoreWork";
import About from "./_components/About";
import Toolkit from "./_components/Toolkit";
import Footer from "./_components/Footer";
import { cards, features } from "./_data/projects";

// Rendered at build time; the résumé button only appears once public/resume.pdf exists.
const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

export default function Home() {
  return (
    <>
      <Nav hasResume={hasResume} />
      <main>
        <Hero />
        <ProofStrip />
        <WorkIndex />

        <section aria-labelledby="selected-work" className="shell">
          <div className="border-t border-line pt-10">
            <p className="label text-ink-3">§ 02 — Selected work</p>
            <h2 id="selected-work" className="mt-6 max-w-[18ch] font-serif text-display">
              Three systems, <em className="text-ink-2">in depth.</em>
            </h2>
          </div>
          {features.map((p, i) => (
            <FeatureCase key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </section>

        <MoreWork projects={cards} />
        <About />
        <Toolkit />
      </main>
      <Footer hasResume={hasResume} />
    </>
  );
}

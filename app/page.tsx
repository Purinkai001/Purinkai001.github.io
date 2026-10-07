import { existsSync } from "node:fs";
import path from "node:path";

import Nav from "./_components/Nav";
import Hero from "./_components/Hero";
import ChapterML from "./_components/ChapterML";
import ChapterFullstack from "./_components/ChapterFullstack";
import ContactActions from "./_components/Contact";
import StoryCanvas from "./_components/story/StoryCanvas";
import ChapterRail from "./_components/story/ChapterRail";
import Chapter from "./_components/story/Chapter";
import Focus from "./_components/story/Focus";

// Checked at build time; the CV buttons only appear while the PDF is in public/.
const hasResume = existsSync(path.join(process.cwd(), "public", "Purin-denkawin-CV.pdf"));

/*
 * One structure, reshaped chapter by chapter, in the order it happened:
 * molecule → DNA helix → neural network → server hub → sphere.
 */
export default function Home() {
  return (
    <>
      <StoryCanvas />
      <Nav hasResume={hasResume} />
      <ChapterRail />
      <main className="relative z-10">
        <Hero />

        <Chapter
          index={0}
          stage={0}
          title="Chemistry."
          line="National silver medal, Thailand Chemistry Olympiad."
          chips={["Triam Udom Suksa School · GPA 3.83"]}
        />

        <Chapter
          index={1}
          stage={1}
          title="Medicine."
          line="Doctor of Medicine candidate, Siriraj Hospital, Mahidol University. Expected 2031."
          chips={["Self-study: multivariable calculus & linear algebra (MIT OCW)"]}
        />

        <Chapter
          index={2}
          stage={2}
          title="Machine learning."
          line="Pathology slides are gigapixel images. CRIFFIN serves a vision–language model over them."
        >
          <Focus>
            <ChapterML />
          </Focus>
        </Chapter>

        <Chapter
          index={3}
          stage={3}
          title="Software."
          line="Platforms for the Siriraj136 community, used by thousands."
          chips={["Next.js", "Firebase", "8 projects"]}
        >
          <Focus>
            <ChapterFullstack />
          </Focus>
        </Chapter>

        <Chapter
          index={4}
          stage={4}
          title="Purin Denkawin"
          line="Medical student and ML/software engineer."
          chips={["Bangkok, Thailand", "Computational pathology", "ML infrastructure", "Production web systems"]}
          footer={<ContactActions hasResume={hasResume} />}
          short
        />

        <footer className="shell flex justify-between pb-10 pt-4">
          <p className="fig">© 2026 Purin Denkawin</p>
          <p className="fig">Bangkok, Thailand</p>
        </footer>
      </main>
    </>
  );
}

import Reveal from "./Reveal";

const timeline = [
  ["2031 (exp.)", "Doctor of Medicine (M.D.)", "Siriraj Hospital, Mahidol University"],
  ["Ongoing", "Multivariable Calculus & Linear Algebra", "MIT OpenCourseWare · independent"],
  ["High school", "High School Diploma · GPA 3.83", "Triam Udom Suksa School"],
  ["Award", "National Silver Medal", "Thailand Chemistry Olympiad (TChO)"],
];

export default function About() {
  return (
    <section id="about" className="shell pb-20 lg:pb-28">
      <div className="grid border-t border-line pt-10 gap-12 lg:grid-cols-12 lg:gap-x-12">
        <Reveal className="lg:col-span-5">
          <p className="label text-ink-3">§ 04 — About</p>
          <h2 className="mt-6 font-serif text-display">
            Medicine taught me the stakes. Engineering lets me ship.
          </h2>
        </Reveal>
        <Reveal className="space-y-6 text-lg text-ink-2 lg:col-span-7" delay={100}>
          <p>
            I&rsquo;m a medical student at the Faculty of Medicine Siriraj Hospital, Mahidol University,
            expected to graduate as an M.D. in 2031. Alongside the curriculum I&rsquo;m the IT developer for
            my class, Siriraj136, building and running the systems our community uses every day — exams,
            ticketing, voting, commerce and learning resources.
          </p>
          <p>
            On the ML side I build infrastructure for computational pathology: serving vision–language models
            over gigapixel slides, and making them fast enough to actually use. I care about systems that hold
            up under real load, and about the people on the other end of them.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-12" delay={100}>
          <ul className="divide-y divide-line border-y border-line">
            {timeline.map(([when, what, where]) => (
              <li
                key={what}
                className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-1 py-4 sm:grid-cols-[9rem_1fr_auto] sm:gap-x-6"
              >
                <span className="label pt-1 text-ink-3">{when}</span>
                <span className="text-ink">{what}</span>
                <span className="col-start-2 text-sm text-ink-3 sm:col-start-3">{where}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

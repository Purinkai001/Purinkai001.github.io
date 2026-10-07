export type Video = {
  id: string; // YouTube id
  title: string;
  thumb: string; // local thumbnail in /public
  label?: string; // tab label when a project has several videos
};

export type Media =
  | { kind: "video"; video: Video }
  | { kind: "videos"; videos: Video[] }
  | { kind: "browser"; src: string; alt: string; url: string }
  | { kind: "phones"; shots: { src: string; alt: string }[] }
  | { kind: "diagram"; name: "criffin" | "simsat" };

export type ProjectLink = {
  label: string;
  href: string;
  note?: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  scale: string;
  role: string;
  stack: string[];
  year?: string;
  tier: "feature" | "card";
  links: ProjectLink[];
  /** Feature cases only */
  challenge?: string;
  built?: string[];
  outcome?: string;
  /** Short footnote under the media, e.g. privacy notes */
  footnote?: string;
  media: Media[];
};

const yt = (id: string, name: string, title: string, label?: string): Video => ({
  id,
  title,
  thumb: `/media/yt-${name}.webp`,
  label,
});

export const projects: Project[] = [
  {
    id: "criffin",
    index: "01",
    title: "CRIFFIN",
    kicker: "ML infrastructure · Computational pathology",
    summary:
      "A multimodal inference engine that serves CONCH, a pathology vision–language model, over gigapixel whole-slide images.",
    scale: "Gigapixel WSIs",
    role: "ML Infrastructure & Systems Engineer",
    stack: ["Python", "PyTorch", "FastAPI", "NGINX", "Redis", "SQLite"],
    tier: "feature",
    links: [],
    challenge:
      "Whole-slide images are gigapixel files sitting on network storage. Every query risked pulling them over NFS again and re-running the model on patches it had already seen.",
    built: [
      "A high-throughput serving backend for CONCH: FastAPI behind NGINX, with job state in SQLite.",
      "Profiled NFS transfer speeds and tuned batch sizes so inference runs continuously instead of waiting on I/O.",
      "A multi-tier cache across Redis, local SSD and serialized PyTorch tensor embeddings, so no patch takes the same forward pass twice.",
    ],
    outcome:
      "Resolved the NFS I/O bottleneck and eliminated redundant forward passes across repeat queries.",
    footnote: "Internal deployment. All slides shown are de-identified.",
    media: [
      { kind: "video", video: yt("0Mdg_ds0Aeg", "criffin", "CRIFFIN product demo") },
      { kind: "diagram", name: "criffin" },
    ],
  },
  {
    id: "simsat",
    index: "02",
    title: "SIMSAT 2026",
    kicker: "Real-time online examination",
    summary:
      "The online exam platform for SIMSAT 2026, taken by more than 4,500 students, with auto-grading and anti-cheat monitoring built in.",
    scale: "4,500+ users",
    role: "IT Developer, Siriraj136 · Full-stack",
    stack: ["Next.js", "Firebase", "TypeScript"],
    year: "2026",
    tier: "feature",
    links: [
      {
        label: "SIMSAT on Facebook",
        href: "https://www.facebook.com/simsatbysirirajstudent",
      },
    ],
    challenge:
      "A high-stakes exam sat remotely by thousands of students at once. Answers can't be lost, results have to come back fast, and integrity has to hold without a proctor in the room.",
    built: [
      "Real-time exam delivery on Next.js and Firebase, serving 4,500+ users.",
      "Auto-grading for multiple choice and partial auto-grading for short answers.",
      "Anti-cheat signals: tab-switch detection plus a per-student submission-timeline monitor for reviewers.",
    ],
    outcome:
      "Delivered SIMSAT 2026 end to end, from sign-in to graded results, for 4,500+ examinees.",
    media: [{ kind: "diagram", name: "simsat" }],
  },
  {
    id: "simpic",
    index: "03",
    title: "SIMPIC 2026",
    kicker: "Live competition platform · Team lead",
    summary:
      "A low-latency platform for live contest rounds, built while leading roughly 50 staff as Associate Assistant of Academics.",
    scale: "~50 staff led",
    role: "Team Lead & Full-stack Engineer",
    stack: ["Next.js", "Firebase", "TypeScript"],
    year: "2026",
    tier: "feature",
    links: [
      {
        label: "Watch the semi-final",
        href: "https://www.youtube.com/watch?v=wrkl7gTc8LY",
      },
    ],
    challenge:
      "In a live round, answers land within the same few seconds, and the scoreboard on stage has to match every team's screen exactly.",
    built: [
      "A real-time contest platform on Next.js and Firebase, engineered for bursty, high-concurrency event traffic.",
      "One authoritative scoring state, eliminating drift between devices during live scoring.",
      "Led and coordinated ~50 staff across competition design, game development and other academic workstreams.",
    ],
    outcome: "Ran the live rounds of SIMPIC 2026, including the Infinity semi-final below.",
    media: [
      {
        kind: "video",
        video: yt("wrkl7gTc8LY", "simpic", "SIMPIC 2026 — Infinity round (semi-final)"),
      },
    ],
  },
  {
    id: "hailnight",
    index: "04",
    title: "HailNight",
    kicker: "Event ticketing",
    summary:
      "Event site and ticketing platform for HailNight 2026, with terms, refund and PDPA-compliant privacy flows.",
    scale: "~3,000 users",
    role: "Full-stack developer",
    stack: ["Next.js", "Firebase"],
    year: "2026",
    tier: "card",
    links: [{ label: "hailnight.com", href: "https://hailnight.com/" }],
    media: [
      {
        kind: "browser",
        src: "/media/hailnight.webp",
        alt: "HailNight 2026 event website home page",
        url: "hailnight.com",
      },
    ],
  },
  {
    id: "buddybudder",
    index: "05",
    title: "BuddyBudder",
    kicker: "On-site interactive game",
    summary:
      "An interactive game for facility visitors, with separate player and admin experiences.",
    scale: "400+ users",
    role: "Full-stack developer",
    stack: ["Next.js", "Firebase"],
    tier: "card",
    links: [
      {
        label: "buddy-budder137.vercel.app",
        href: "https://buddy-budder137.vercel.app/",
        note: "Gated access",
      },
    ],
    media: [
      {
        kind: "videos",
        videos: [
          yt("EW70xqSozKY", "buddybudder-student", "BuddyBudder — player walkthrough", "Player"),
          yt("mBmylMY7exM", "buddybudder-admin", "BuddyBudder — admin walkthrough", "Admin"),
        ],
      },
    ],
  },
  {
    id: "siriraj136",
    index: "06",
    title: "siriraj136.com",
    kicker: "Academic resource hub",
    summary:
      "The class portal for Siriraj136: shared study resources, an academic calendar and one place for every university system.",
    scale: "400+ users",
    role: "Full-stack developer",
    stack: ["Next.js", "Firebase"],
    tier: "card",
    links: [{ label: "siriraj136.com", href: "https://siriraj136.com/" }],
    media: [
      {
        kind: "browser",
        src: "/media/siriraj136-2.webp",
        alt: "siriraj136.com dashboard with upcoming events, assignments and examinations",
        url: "siriraj136.com",
      },
    ],
  },
  {
    id: "merchandise",
    index: "07",
    title: "Siriraj136 Merchandise",
    kicker: "E-commerce",
    summary:
      "Storefront for official class merchandise, with pre-orders, a cart and self-serve order tracking.",
    scale: "Pre-order store",
    role: "Full-stack developer",
    stack: ["Next.js", "Firebase"],
    year: "2025",
    tier: "card",
    links: [
      {
        label: "merchandise.siriraj136.com",
        href: "https://merchandise.siriraj136.com/",
      },
    ],
    media: [
      {
        kind: "browser",
        src: "/media/merchandise.webp",
        alt: "Siriraj136 merchandise storefront",
        url: "merchandise.siriraj136.com",
      },
    ],
  },
  {
    id: "sipistar",
    index: "08",
    title: "SIPIstar",
    kicker: "Authenticated live voting",
    summary:
      "A popular-vote platform for SIPIstar 2026. 10% of online revenue went to the Siriraj Foundation.",
    scale: "30,000+ votes",
    role: "Full-stack developer",
    stack: ["Next.js", "Firebase"],
    year: "2026",
    tier: "card",
    links: [{ label: "SIPIstar on Facebook", href: "https://www.facebook.com/sipistar2023" }],
    media: [
      {
        kind: "phones",
        shots: [
          { src: "/media/sipistar-header.webp", alt: "SIPIstar 2026 popular vote landing screen" },
          { src: "/media/sipistar-list.webp", alt: "SIPIstar voting list with live vote counts" },
        ],
      },
    ],
  },
  {
    id: "codetype",
    index: "09",
    title: "CodeType",
    kicker: "Personal project",
    summary:
      "Typing practice on real source code: load a GitHub repo and type it with VS Code–accurate indentation and mechanical key sounds.",
    scale: "Side project",
    role: "Solo developer",
    stack: ["Next.js", "TypeScript"],
    tier: "card",
    links: [{ label: "codetyper-ochre.vercel.app", href: "https://codetyper-ochre.vercel.app/" }],
    media: [
      {
        kind: "browser",
        src: "/media/codetype.webp",
        alt: "CodeType typing practice editor",
        url: "codetyper-ochre.vercel.app",
      },
    ],
  },
];

export const features = projects.filter((p) => p.tier === "feature");
export const cards = projects.filter((p) => p.tier === "card");

export const profile = {
  name: "Purin Denkawin",
  email: "purinkai001@gmail.com",
  github: "https://github.com/Purinkai001",
  youtube: "https://www.youtube.com/@purinkai4947",
  location: "Bangkok, Thailand",
};

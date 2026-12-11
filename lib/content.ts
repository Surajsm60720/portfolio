/**
 * Single source of truth for every word and number on this site.
 *
 * PRIME DIRECTIVE: every factual claim here traces to either
 *   - ~/codes/Resume/cv.tex (dates, metrics, education, publication), or
 *   - the corresponding repository's own README.md (features, versions).
 *
 * Do not add or reword a claim without re-verifying it against its source.
 * The previous build of this site went nine months stale because copy was
 * scattered across nine components. It lives here now so a release means
 * editing one file.
 *
 * Marketing versions for Tether / Saizen / LifeOS are not edited here —
 * they come from lib/project-versions.json, regenerated weekly by
 * scripts/sync-github.mjs (highest semver across GitHub Release + README).
 */

import projectVersions from "./project-versions.json";

const V = projectVersions.versions;

export const identity = {
  name: "Suraj Menon",
  fullName: "Suraj Sreeprakash Menon",
  /* The thesis. Everything below is evidence for it.
     An earlier version read "a user base of one, sometimes it escapes",
     which was wrong about the person: it framed shipped apps, a published
     add-on, a paper and three internships as a private hobby. */
  thesis: "I ship what I start.",
  thesisNote:
    "Every one of these began as a problem \u2014 mine, a customer's, or a team's. The good ones stopped being only mine.",
  role: "Founding Engineer at Questili",
  location: "Bengaluru, IN",
  timezone: "Asia/Kolkata",
  email: "surajsm218@gmail.com",
  resume: "/cv.pdf",
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/Surajsm60720" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/surajmenon60720/" },
  { label: "X", href: "https://x.com/surajsm223" },
  { label: "Instagram", href: "https://www.instagram.com/stargazer60720/" },
] as const;

/* ------------------------------------------------------------ projects */

export interface Project {
  slug: string;
  name: string;
  /** The complaint, first person. This is the signature — see spec §6a. */
  itch: string;
  /** One sentence: what it actually is. */
  what: string;
  /** Two to three sentences of substance. */
  body: string;
  /** Mono chips: versions, counts, measured results. Numbers only, no adjectives. */
  facts: string[];
  stack: string[];
  repo?: string;
  live?: string;
  /** Anything unusual worth a line of its own. */
  note?: string;
  /** Engineering documents written before or alongside the build. */
  docs?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    slug: "tether",
    name: "Tether",
    itch: "The file was stuck on the Mac in the other room, and every way to get it wanted a cloud account.",
    what: "A Mac host and iPhone client that browse shared folders, send files, run a scoped terminal and drive allowlisted coding agents — locally, with no account.",
    body: "Pair once with a QR code; the phone keeps a Keychain device key and opens the Mac again without typing a password. Only the folders you share are visible, every session is ChaChaPoly over Network.framework with no third-party crypto, and allowlisted agents (Claude Code, Cursor Agent, Codex, OpenCode and related CLIs) run as a live PTY on the Mac with Live Activity status on the Island. Away from home Wi-Fi, a saved address or a small self-hosted relay keeps the same encrypted channel.",
    facts: [V.tether, "No cloud", "ChaChaPoly", "Live Activity"],
    stack: ["Swift", "SwiftUI", "Network.framework", "CryptoKit", "WidgetKit"],
    repo: "https://github.com/Surajsm60720/Tether",
    live: "https://tethersite.vercel.app",
    note: "No third-party networking or crypto libraries.",
    docs: [
      {
        label: "PRD",
        href: "https://github.com/Surajsm60720/Tether/blob/master/docs/PRD.md",
      },
      {
        label: "Design",
        href: "https://github.com/Surajsm60720/Tether/blob/master/docs/DESIGN.md",
      },
    ],
  },
  {
    slug: "nefarith",
    name: "Nefarith",
    itch: "The reply was text on a screen, and by the next day it had forgotten me.",
    what: "Five companions on a Mac who talk out loud, remember you, and run the house from the menu bar.",
    body: "Press \u2325Space in any app, or the menu bar, and one of them answers out loud in a voice that runs on the Mac. What you tell them to remember is kept for all five, and anything they want to save on their own waits for your OK. They open and tile apps, speak their own reminders, and stand on stage as Live2D characters; chat goes to Claude, the record stays in one SQLite file, and an iPhone remote in the repository talks to the same hub.",
    facts: ["5 companions", "On-device voices", "\u2325Space", "SQLite"],
    stack: ["Swift", "SwiftUI", "TypeScript", "Fastify", "Python", "MLX"],
    repo: "https://github.com/Surajsm60720/nefarith",
    note: "Voices and speech recognition stay on the Mac. The Live2D models are licensed separately and are not in the repo.",
    docs: [
      {
        label: "Architecture",
        href: "https://github.com/Surajsm60720/nefarith/blob/main/docs/V1-ARCHITECTURE.md",
      },
      {
        label: "Build notes",
        href: "https://github.com/Surajsm60720/nefarith/blob/main/docs/BUILD-REFERENCE.md",
      },
    ],
  },
  {
    slug: "saizen",
    name: "Saizen",
    itch: "Every anime client I tried wanted an account, an ad, or a subscription.",
    what: "A personal iOS anime client that resolves installable stream modules and plays them in a custom native player.",
    body: "Watch installs source modules rather than shipping a fixed scraper, so a broken source is a module update instead of an app release. Playback runs through custom AVPlayer chrome with AniSkip opening and ending marks, gesture seeking and speed control. Downloads hold a resilient queue with pause, resume and offline library playback; AniList and MAL sign-in back the home rails.",
    facts: [V.saizen, "Sideload only", "HLS + MP4", "AniList / MAL"],
    stack: ["Next.js", "Capacitor 7", "Swift", "AVPlayer", "TypeScript"],
    repo: "https://github.com/Surajsm60720/Saizen",
    live: "https://saizen.vercel.app",
    docs: [
      {
        label: "Module contract",
        href: "https://github.com/Surajsm60720/Saizen/blob/main/docs/MODULE_CONTRACT.md",
      },
      {
        label: "Security test plan",
        href: "https://github.com/Surajsm60720/Saizen/blob/main/docs/SECURITY_TEST_PLAN.md",
      },
    ],
  },
  {
    slug: "nammalakes",
    name: "NammaLakes",
    itch: "Nobody notices a lake is dying until it already has.",
    what: "A distributed IoT system monitoring the health of urban lakes in real time.",
    body: "Sensor readings move through RabbitMQ into fault-tolerant FastAPI microservices with structured logging, so a failing node degrades the feed rather than dropping it. An Isolation Forest model flags water-quality anomalies automatically, and the dashboard renders the live series without waiting on a full refresh.",
    facts: ["3 sensors @ 5s", "17,000+ points/day", "Isolation Forest"],
    stack: ["FastAPI", "RabbitMQ", "Vite + React", "Recharts", "PostgreSQL"],
    repo: "https://github.com/NammaLakes",
    live: "https://nammalakes.github.io/",
    note: "Published in IJLTEMAS, 2025.",
  },
  {
    slug: "lifeos",
    name: "LifeOS",
    itch: "I kept missing things I had already told myself I would remember.",
    what: "A calendar-centric iOS app for tracking day-to-day life, game events and entertainment progress — locally, with no accounts.",
    body: "One entry model covers IRL plans, gacha-game cadence and reading logs, with recurrence, pity counters and occurrence-level completion. An Ongoing Events tab holds multi-day windows, and a Game Timeline import fills a version's events from one JSON file. Everything stays on device behind an optional Face ID lock, with weekly backups to a folder you pick; v1.0.6 writes a snapshot Nefarith can read, and checks any change the companion asks for before applying it.",
    facts: [V.lifeos, "Local-first", "Game Timeline", "No accounts"],
    stack: ["Swift", "SwiftUI", "SwiftData", "MapKit"],
    repo: "https://github.com/Surajsm60720/LifeOS",
    live: "https://lifeossite.vercel.app/",
  },
  {
    slug: "nano-prune-canvas",
    name: "NanoPrune Canvas",
    itch: "You cannot tell whether a model fits on the device until after you have already compressed it.",
    what: "A browser toolkit for simulating magnitude pruning and post-training quantization before deploying to edge hardware.",
    body: "Upload a PyTorch or ONNX model and it parses the architecture into an interactive node graph, colour-coding edges by weight magnitude. Pruning threshold and quantization precision update global and per-layer sparsity live, and the hardware panel reports flash and SRAM fit, inference time, energy per inference and battery life across a catalogue of embedded targets.",
    facts: ["26 embedded targets", "FP32 → INT4", "PyTorch + ONNX"],
    stack: ["FastAPI", "Next.js", "React Flow", "Recharts", "PyTorch"],
    repo: "https://github.com/Surajsm60720/nano-prune-canvas",
  },
  {
    slug: "linux-starter-pack",
    name: "Linux Starter Pack",
    itch: "Fresh install, twelfth time, and I am looking up the package manager syntax again.",
    what: "A cross-platform TUI that installs your usual packages on whichever distribution you just landed on.",
    body: "Detects the package manager, resolves dependencies and falls back intelligently when a package is named differently downstream. Mirror latency is checked in parallel so downloads pick a live mirror instead of the default one, and every generated command is reviewable before it runs.",
    facts: ["12 distributions", "60% faster installs", "Parallel mirror checks"],
    stack: ["Python", "Textual", "Next.js", "Tailwind CSS"],
    repo: "https://github.com/Surajsm60720/linux-starter-pack",
    live: "https://linuxstarterpack.vercel.app/",
  },
  {
    slug: "llm-chat-navigator",
    name: "LLM Chat Navigator",
    itch: "The answer was somewhere in this chat, forty messages ago.",
    what: "A browser extension that indexes your own prompts in a long LLM conversation so you can jump straight to one.",
    body: "Builds a searchable index of every message in the thread and scrolls to any of them on click, with live filtering and a running count. Handles platforms that lazy-load older messages as you scroll up, so the index keeps growing instead of silently truncating.",
    facts: ["ChatGPT + Gemini", "Lazy-load aware"],
    stack: ["JavaScript", "WebExtensions API"],
    repo: "https://github.com/Surajsm60720/llm-chat-navigator",
    live: "https://addons.mozilla.org/en-US/firefox/addon/llm-chat-navigator/",
    note: "Published on the Firefox add-ons store.",
  },
];

/* ------------------------------------------------------- experience */

export interface Role {
  company: string;
  title: string;
  period: string;
  current?: boolean;
  body: string;
  facts: string[];
  stack: string[];
}

export const roles: Role[] = [
  {
    company: "Questili",
    title: "Founding Engineer",
    period: "Nov 2026 — Present",
    current: true,
    body: "On Avalon Flow (Kin), built the path where a person, not the model, authorizes a GitHub action: signed grants, hardware-backed keys, an append-only audit log, and an executor that runs each granted action once. Shipped a staff-training marker that matches its Python reference on 70,696 answers, and Raven, a read-only WhatsApp workspace that saves chats and media without sending or editing messages.",
    facts: ["Person authorizes the action", "70,696 answers", "Read-only WhatsApp"],
    stack: ["TypeScript", "Python", "Fastify", "PostgreSQL"],
  },
  {
    company: "Plivo",
    title: "Forward Deployed Engineer Intern",
    period: "Feb 2026 — Sep 2026",
    body: "Shipped an n8n and Python automation that, on ticket creation, loads the customer's recent calls and messages from Redshift and posts an LLM summary on the thread, removing the manual log lookup at the start of triage. Debugged production voice and messaging failures across Plivo Voice, SMS, WhatsApp, Verify, Zentrunk SIP trunking and PHLO, using application logs, OpenSearch, Wireshark packet captures and Postman replay. Instrumented customer traffic in Grafana so capacity and rate-limit problems showed up before they became outages.",
    facts: [
      "Triage automation shipped",
      "200+ tickets/month",
      "APAC · EMEA · US",
    ],
    stack: [
      "Python",
      "n8n",
      "Redshift",
      "OpenSearch",
      "Grafana",
      "Wireshark",
      "SIP / Voice APIs",
    ],
  },
  {
    company: "Jabsz Gaming Studios",
    title: "Full Stack Developer Intern",
    period: "Oct 2025 — Feb 2026",
    body: "Led a full UI/UX redesign of the company website, then migrated the production frontend from React to Next.js App Router, integrating legacy JavaScript and global CSS through custom build tooling. Also moved the production database off Firebase onto Supabase, porting the data into a relational PostgreSQL schema and rewriting every client-side access path against the new SDK.",
    facts: ["Lighthouse 50 → 90", "Firebase → Supabase", "React → Next.js"],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "WebP"],
  },
  {
    company: "BharatCrest",
    title: "Full Stack Developer Intern",
    period: "Jun 2025 — Aug 2025",
    body: "Built HRMatcher, a recruitment platform automating candidate screening with skill-based filtering and similarity ranking through the Google Gemini API. Also developed a full-stack restaurant management system with real-time order tracking, billing and automated inventory with low-stock alerts.",
    facts: ["100+ resumes in <5 min", "20–30% faster load times"],
    stack: ["React", "FastAPI", "Python", "TypeScript", "Gemini API", "SQLite"],
  },
];

/* --------------------------------------------------------- ship log */

export interface ShipEntry {
  /** ISO, at whatever precision is honest: YYYY, YYYY-MM or YYYY-MM-DD. */
  date: string;
  label: string;
  detail: string;
  href?: string;
}

/**
 * The entries GitHub cannot know about. Releases are generated weekly into
 * lib/ship-log.json by scripts/sync-github.mjs; these are merged with them at
 * render and sorted together.
 *
 * Do not add a release here — it will appear twice. This list is for things
 * that happened off GitHub.
 */
export const shipLogCurated: ShipEntry[] = [
  {
    date: "2026-12-08",
    label: "LifeOS v1.0.6",
    detail:
      "Nefarith can read a local snapshot and ask to change an event. Weekly backups and Game Timeline import landed in 1.0.4 and 1.0.5. The Live Activity is gone.",
    href: "https://github.com/Surajsm60720/LifeOS",
  },
  {
    date: "2026-11-24",
    label: "AI test case paper",
    detail: "Published in IJLTEMAS.",
    href: "https://doi.org/10.51583/IJLTEMAS.2026.151100034",
  },
  {
    date: "2026-11-11",
    label: "Nefarith",
    detail: "Five companions on the Mac who talk out loud and remember you.",
    href: "https://github.com/Surajsm60720/nefarith",
  },
  {
    date: "2026-11",
    label: "Started at Questili",
    detail: "Founding Engineer.",
  },
  {
    date: "2026-10-27",
    label: "Tether v3.4",
    detail:
      "Local-dev preview, OpenCode, and tap-to-download. Current build; the latest GitHub release is v3.3.",
    href: "https://github.com/Surajsm60720/Tether",
  },
  {
    date: "2026-10",
    label: "Tether site",
    detail: "Marketing site for the Mac and iPhone pair — local files, terminal and agents.",
    href: "https://tethersite.vercel.app",
  },
  {
    date: "2026-08-28",
    label: "Saizen site",
    detail: "One-page static site for the app. No animation dependencies.",
    href: "https://saizen.vercel.app",
  },
  {
    /* Saizen patch versions ship in-app without a GitHub Release IPA, so the
       Releases half of the sync never sees them. Work-card chips still move
       via lib/project-versions.json (README-aware). This curated row is the
       ship-log highlight for the patch — update the detail when it matters. */
    date: "2026-09",
    label: "Saizen v1.4.7",
    detail:
      "Soft captions and Continue Watching cleanup. Shipped in-app, not as a GitHub release.",
    href: "https://github.com/Surajsm60720/Saizen",
  },
  {
    date: "2026-08-23",
    label: "LifeOS site",
    detail: "Rebuilt from a single-file prototype onto Next.js.",
    href: "https://lifeossite.vercel.app/",
  },
  {
    /* LifeOS has no GitHub Releases. Work chips sync from the README; this
       row is the ship-log highlight for the patch. */
    date: "2026-09-25",
    label: "LifeOS v1.0.3",
    detail: "Pity counters for Genshin, Star Rail and Wuthering Waves.",
    href: "https://github.com/Surajsm60720/LifeOS",
  },
  {
    date: "2026-03",
    label: "NanoPrune Canvas",
    detail: "Pruning and quantization simulator with edge-hardware fit analysis.",
    href: "https://github.com/Surajsm60720/nano-prune-canvas",
  },
  {
    date: "2025-09",
    label: "i-made-an-oopsie",
    detail: "A recovery script, written after the fact. Repeatedly.",
    href: "https://github.com/Surajsm60720/i-made-an-oopsie",
  },
  {
    date: "2026-02",
    label: "Started at Plivo",
    detail: "Forward Deployed Engineer Intern.",
  },
  {
    date: "2025-11",
    label: "LLM Chat Navigator",
    detail: "Published on the Firefox add-ons store.",
    href: "https://addons.mozilla.org/en-US/firefox/addon/llm-chat-navigator/",
  },
  {
    date: "2025-10",
    label: "NammaLakes paper",
    detail: "Published in IJLTEMAS.",
    href: "https://doi.org/10.51583/IJLTEMAS.2025.1409000060",
  },
];

/* ------------------------------------------------------------ proof */

export interface ProofItem {
  kind: string;
  title: string;
  meta: string;
  detail?: string;
  href?: string;
  hrefLabel?: string;
}

export const proof: ProofItem[] = [
  {
    kind: "Publication",
    title: "AI Based Test Case Generation",
    meta: "International Journal of Latest Technology in Engineering, Management and Applied Science · November 2026",
    detail:
      "Generates black-box test cases from requirement documents. The system in the paper is a React and Next.js frontend, FastAPI workers, and Kafka.",
    href: "https://doi.org/10.51583/IJLTEMAS.2026.151100034",
    hrefLabel: "DOI",
  },
  {
    kind: "Publication",
    title:
      "NammaLakes: IoT-Based Real-Time Distributed Lakes Monitoring System",
    meta: "International Journal of Latest Technology in Engineering, Management and Applied Science · 2025",
    detail:
      "A distributed IoT architecture using RabbitMQ and ML-based anomaly detection for real-time water quality monitoring.",
    href: "https://doi.org/10.51583/IJLTEMAS.2025.1409000060",
    hrefLabel: "DOI",
  },
  {
    kind: "Education",
    title: "B.E. Information Science, Dayananda Sagar College of Engineering",
    meta: "VTU · Bengaluru · 2022 — 2026",
    detail: "CGPA 8.9",
  },
  {
    kind: "Certification",
    title: "The Complete Full-Stack Web Development Bootcamp",
    meta: "Udemy · 2025",
    href: "https://www.udemy.com/certificate/UC-3c7703b2-28fe-4ae1-a8ed-1ef0133d89b5/",
    hrefLabel: "Certificate",
  },
];

/* --------------------------------------------------- the night sky */

/**
 * The one line shown above the top of the page. Nothing else goes up there —
 * the sky is a room, not another section.
 *
 * Unattributed on purpose. A famous quotation would be the one thing on this
 * site that nobody could check, and misattribution is the most common way
 * that happens.
 */
export const skyLines: string[] = [
  "You went up past the top. There is nothing here but this.",
  "Most people stop at the beginning.",
  "The page ends downward. This is the other direction.",
  "Nothing up here. That was rather the point.",
];

/* ----------------------------------------------------- stack ledger */

export interface LedgerRow {
  name: string;
  usedIn: string;
}

export interface LedgerGroup {
  label: string;
  rows: LedgerRow[];
}

/** Every row names where it was actually used. A skill with no project is not a skill. */
export const ledger: LedgerGroup[] = [
  {
    label: "Languages",
    rows: [
      { name: "TypeScript", usedIn: "Nefarith · Saizen · NanoPrune · this site" },
      { name: "Python", usedIn: "Nefarith · NammaLakes · NanoPrune · Linux Starter Pack" },
      { name: "Swift", usedIn: "Nefarith · Tether · Saizen · LifeOS" },
      { name: "SQL", usedIn: "NammaLakes · HRMatcher" },
      { name: "Bash", usedIn: "i-made-an-oopsie" },
    ],
  },
  {
    label: "Frontend",
    rows: [
      { name: "Next.js", usedIn: "Saizen · LifeOS site · Jabsz migration" },
      { name: "React", usedIn: "Nefarith · NammaLakes · TravelEase · HRMatcher" },
      { name: "SwiftUI", usedIn: "Nefarith · Tether · LifeOS" },
      { name: "Live2D", usedIn: "Nefarith — companions on stage" },
      { name: "Tailwind CSS", usedIn: "Linux Starter Pack · TravelEase" },
      { name: "Recharts", usedIn: "NammaLakes · NanoPrune" },
    ],
  },
  {
    label: "Backend",
    rows: [
      { name: "FastAPI", usedIn: "NammaLakes · NanoPrune" },
      { name: "Fastify", usedIn: "Nefarith · Raven" },
      { name: "Node.js", usedIn: "Nefarith · TravelEase" },
      { name: "RabbitMQ", usedIn: "NammaLakes" },
      { name: "SIP / Voice APIs", usedIn: "Plivo" },
      { name: "Network.framework", usedIn: "Tether — Bonjour, TCP, relay" },
    ],
  },
  {
    label: "Data & cloud",
    rows: [
      { name: "PostgreSQL", usedIn: "NammaLakes · Raven" },
      { name: "SQLite", usedIn: "Nefarith · HRMatcher" },
      { name: "Supabase", usedIn: "TravelEase" },
      { name: "Amazon Redshift", usedIn: "Plivo triage automation" },
      { name: "OpenSearch", usedIn: "Plivo — log and trace search" },
      { name: "Vercel", usedIn: "Everything with a live link" },
    ],
  },
  {
    label: "Tooling",
    rows: [
      { name: "Docker", usedIn: "NammaLakes" },
      { name: "GitHub Actions", usedIn: "Saizen · LifeOS" },
      { name: "CryptoKit", usedIn: "Tether — ChaChaPoly / HKDF" },
      { name: "WidgetKit", usedIn: "Tether" },
      { name: "MLX", usedIn: "Nefarith — on-device voices" },
      { name: "n8n", usedIn: "Plivo automation" },
      { name: "Grafana", usedIn: "Plivo — traffic and concurrency" },
      { name: "Wireshark", usedIn: "Plivo — PCAP root cause" },
      { name: "Capacitor", usedIn: "Saizen" },
    ],
  },
];

/* ------------------------------------------------------- the site itself */

/** Where this page itself lives. */
export const site = {
  version: "3.0.0",
  repo: "https://github.com/Surajsm60720/portfolio",
} as const;

/* -------------------------------------------------------------- quips */

/**
 * The line under the thesis, picked at random per visit and cycled on click.
 *
 * Every one of these is checkable against the page it sits on — the prime
 * directive at the top of this file does not get a comedy exemption. A quip
 * that invents a fact would be the one lie on a page whose whole argument is
 * that it does not have any.
 */
export const quips: string[] = [
  "This section is called \u201Chero\u201D. Every portfolio has one. Sorry.",
  "There is a bar chart further down that proves he mostly works at 20:00.",
  "The clock in the corner is his, not yours. The theme follows your system.",
  "No webfonts. The type is whatever your system already had loaded.",
  "Nothing here is a stock photo, on the technicality that nothing here is a photo.",
  "Every claim on this page traces to a r\u00e9sum\u00e9 or a README. Low bar. Most sites trip on it.",
  "The chart further down is real commit data, resynced from GitHub every week.",
  "The complaint comes before the project because that is the order it happened in.",
  "This page prints properly. Genuinely. Try it.",
  "No animation library. The one thing that moves does it with two CSS properties.",
  "The projects below are ordered by what they took, not by when they happened.",
  "The greeting runs on your clock. Everything else on this page runs on his.",
  "The previous version of this page sat unchanged for nine months. Every word now lives in one file so that is harder to repeat.",
  "Yes, the quote shrinking into the margin was deliberate.",
  "You can click this line. That is the whole feature.",
];

/* --------------------------------------------------------- hour notes */

/**
 * What each hour of the visitor's day is generally like. One line is chosen
 * per visit; the pick is stable for as long as the hour and the day are.
 *
 * Three rules govern what may go in here:
 *
 *  1. A note describes the hour, never Suraj. The greeting runs on the
 *     reader's clock, so anything keyed to his data — his peak commit hours,
 *     the chart further down this page — is false for every reader outside
 *     IST.
 *  2. No invented statistics. Where a note asserts something it is something
 *     that holds generally and can be checked: clocks skipping at 2 AM for
 *     daylight saving, the circadian nadir, the cortisol rise after waking,
 *     meridiem giving us AM and PM, melatonin onset in the late evening.
 *  3. **It must be true on the day it appears.** The first version was
 *     hour-only, so a Sunday at 09:00 claimed standup was running long and
 *     markets were opening. Sixteen of ninety-six lines assumed a working
 *     day. Hours where that matters now carry a weekend set, and 17:00
 *     carries a Friday one.
 *
 * Indexed 0-23. Selection is friday, then weekend, then weekday.
 */
const weekday: string[][] = [
  [
    "Midnight. The date changed while you were reading this.",
    "The one hour that belongs to two days at once.",
    "Cinderella's deadline. Everyone else negotiates.",
    "The hour of \u201Cone more thing\u201D, indefinitely.",
  ],
  [
    "The hour of one more episode.",
    "Nothing good has ever been bought at one in the morning.",
    "Too late to start, too early to give up.",
    "The hour tomorrow's problem gets created.",
  ],
  [
    "Nothing written now survives review.",
    "The hour clocks skip in spring and repeat in autumn.",
    "Bars are closing. Somewhere, always.",
    "The last honest hour before the body objects.",
  ],
  [
    "The circadian low \u2014 the body's least favourite hour.",
    "Core body temperature is near its lowest right about now.",
    "The hour that makes every decision look worse than it is.",
    "The devil's hour, if you are superstitious. Just cold, if not.",
  ],
  [
    "Bakers are up. Almost nobody else is.",
    "The hour before the one anyone admits to.",
    "First flights are boarding somewhere unpleasant.",
    "Dawn is closer than it feels.",
  ],
  [
    "Birds first. Everyone else in a bit.",
    "The dawn chorus is peaking, seasonally speaking.",
    "The hour alarms are set for and then renegotiated.",
    "Bread is out of the oven. You are not near it.",
  ],
  [
    "Roughly sunrise, most of the year, most of the world.",
    "The hour of the first honest decision of the day.",
    "Cortisol is climbing whether you asked it to or not.",
    "A gym is unlocking somewhere. A snooze button elsewhere.",
  ],
  [
    "First coffee, last snooze.",
    "The hour of showers and half-formed plans.",
    "Toast is being burnt at scale.",
    "The news is on and nobody is listening yet.",
  ],
  [
    "Commutes, and the quiet resentment of commutes.",
    "The hour of school runs and unread messages.",
    "Peak toast-to-inbox transition.",
    "Trains are full. Patience is not.",
  ],
  [
    "Standup is happening somewhere, and running long.",
    "The hour calendars were invented to ruin.",
    "Inbox zero is briefly plausible.",
    "Markets are opening somewhere, loudly.",
  ],
  [
    "Peak focus, for about forty minutes, before the first meeting.",
    "The hour the second coffee stops helping.",
    "The hour meetings colonised first.",
    "Concentration is real now. Spend it well.",
  ],
  [
    "Too late for breakfast, too early to admit you want lunch.",
    "The hour of pretending you are not hungry.",
    "Elevenses, if you are being honest about it.",
    "The last quiet hour before the afternoon happens.",
  ],
  [
    "Solar noon, give or take how far your timezone is lying.",
    "Midday. The sun is roughly where the clock claims it is.",
    "The hour lunch is decided by whoever speaks first.",
    "Noon \u2014 meridiem, and the reason we say AM and PM.",
  ],
  [
    "The after-lunch dip. It has a real name: postprandial somnolence.",
    "The hour meetings should be illegal.",
    "One o'clock, and the day quietly resets.",
    "Attention is elsewhere, and it is not entirely your fault.",
  ],
  [
    "The afternoon trough. Move the important meeting.",
    "The hour of the third coffee and its diminishing returns.",
    "Nothing decided now will be remembered by five.",
    "Peak hour for staring at a wall productively.",
  ],
  [
    "Chai, in the country this page was written from.",
    "Afternoon tea, wherever that is still observed.",
    "The hour school lets out and traffic notices.",
    "The second wind, if it is coming at all.",
  ],
  [
    "The hour of remembering what you meant to do at ten.",
    "Alertness climbs again around now. Use it.",
    "The hour of \u201Clet us pick this up tomorrow\u201D.",
    "Physical performance peaks in the late afternoon, roughly here.",
  ],
  [
    "Somewhere a deploy is going out this late in the day. Bold.",
    "Five o'clock \u2014 the hour clocks were built to reach.",
    "The hour of the last honest commit.",
    "A standup is being rescheduled to tomorrow as we speak.",
  ],
  [
    "Commutes again, backwards.",
    "The hour of the walk home and the podcast that finishes it.",
    "Golden hour, if the sky is cooperating.",
    "The hour work stops being paid for.",
  ],
  [
    "Dinner, for most of the world that keeps to one.",
    "The hour the day stops asking anything of you.",
    "Kitchens are loud. Inboxes are not.",
    "The hour after which nothing urgent is actually urgent.",
  ],
  [
    "Prime time \u2014 a name broadcast television left behind.",
    "The hour of the good intention and the second episode.",
    "Somewhere a side project is being opened.",
    "The hour the day turns voluntary.",
  ],
  [
    "The hour of one more small fix.",
    "Melatonin is rising. It has opinions about your screen.",
    "The hour tomorrow's plans are made and not kept.",
    "Everything feels tractable now. It will not at eleven.",
  ],
  [
    "The hour of the fix that breaks two other things.",
    "The hour sleep is scheduled, then negotiated.",
    "Ten o'clock. Somewhere the last train is leaving.",
    "The hour good judgement starts filing for leave.",
  ],
  [
    "Late enough that tomorrow is technically the plan.",
    "The hour before the date changes underneath you.",
    "The last hour that still counts as today.",
    "Eleven. Everything after this is borrowed.",
  ],
];
/** Saturday and Sunday, for the hours where the weekday line would be wrong. */
const weekend: Record<number, string[]> = {
  8: [
    "Nobody is commuting anywhere. That is the entire point of today.",
    "The hour a weekday would have started. It did not.",
    "Somewhere a very long breakfast is being assembled.",
  ],
  9: [
    "No standup. Nothing is running long.",
    "The markets are shut and so, mostly, is everyone.",
    "The hour that feels early only because it usually is.",
  ],
  10: [
    "Peak focus, spent on something entirely optional.",
    "The first genuinely unclaimed hour of the week.",
    "No meeting has any right to this one.",
  ],
  13: [
    "Lunch, with nobody waiting on the other side of it.",
    "The after-lunch dip, but nothing is expected of you.",
    "One o'clock, and the day is still mostly ahead.",
  ],
  14: [
    "The afternoon trough, off the clock, which helps.",
    "The hour of the nap that was not planned.",
    "Nothing decided now needs to be decided.",
  ],
  15: [
    "Chai, in the country this page was written from.",
    "No traffic, no school run, no reason to be anywhere.",
    "The hour that goes missing on a good weekend.",
  ],
  17: [
    "No deploy. Nothing is on fire. Probably.",
    "The hour the light starts to go and nobody minds.",
    "Somewhere a side project is getting the good hours for once.",
  ],
  18: [
    "Nobody is commuting home because nobody left.",
    "The hour a weekday would have ended. It did not start.",
    "Golden hour, if the sky is cooperating.",
  ],
  19: [
    "Dinner, taken slowly for once.",
    "The hour the weekend admits it is nearly over.",
    "Kitchens are loud. Nothing else is.",
  ],
};

/** Friday alone — the one line that only makes sense at the end of a week. */
const friday: Record<number, string[]> = {
  17: [
    "Somewhere a deploy is going out before the weekend. Bold.",
    "The hour Friday stops pretending to be a working day.",
    "The last honest commit of the week.",
  ],
};

/** friday, then weekend, then weekday. `day` is 0 (Sunday) to 6. */
export function notesFor(hour: number, day: number): string[] {
  if (day === 5 && friday[hour]) return friday[hour];
  if ((day === 0 || day === 6) && weekend[hour]) return weekend[hour];
  return weekday[hour];
}


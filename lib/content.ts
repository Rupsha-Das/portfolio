/**
 * Canonical content source for the redesigned portfolio.
 *
 * Typed, centralized, presentation-free. Components render from here;
 * nothing here imports UI. Facts below come from the previous
 * `lib/data.ts` / resume record — no invented employers, metrics, or quotes.
 */

/**
 * Verified personal details only. No city, no employer-issued title beyond
 * what the internship was called, no invented availability claims.
 */
export const PROFILE = {
  name: "Rupsha Das",
  role: "Full-Stack Developer",
  oneLiner: "I take ideas from first concept to working product.",
  email: "dasrupsha2020@gmail.com",
  phone: "+91 90730 40582",
  phoneHref: "tel:+919073040582",
} as const;

export type SocialLink = {
  platform: string;
  handle: string;
  url: string;
  blurb: string;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "GitHub",
    handle: "Rupsha-Das",
    url: "https://github.com/Rupsha-Das",
    blurb: "Code, experiments, works-in-progress",
  },
  {
    platform: "LinkedIn",
    handle: "rupsha-das",
    url: "https://www.linkedin.com/in/rupsha-das-b6b5a8253/",
    blurb: "Work history & recommendations welcome",
  },
  {
    platform: "Instagram",
    handle: "rupsha.py",
    url: "https://www.instagram.com/rupsha.py/",
    blurb: "Building in public, visual notes",
  },
  {
    platform: "X",
    handle: "@das_rupsha18562",
    url: "https://x.com/das_rupsha18562",
    blurb: "Short notes on shipping software",
  },
];

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Journey", href: "/#journey" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

/* ---------------- experience ---------------- */

export type ExperienceLink = { label: string; href: string };

/**
 * Internships only — the two that are on record. Dates and cities are
 * deliberately absent: they were never verified, so they are not shown.
 */
export type Experience = {
  id: string;
  index: string;
  company: string;
  role: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
  links?: ExperienceLink[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: "zedblox",
    index: "01",
    company: "ZedBlox",
    role: "Full-Stack Development / Engineering Intern",
    summary:
      "Frontend engineering, backend integration and AI/ML-related development on a live product — building the admin side of things and modernising how it looks and behaves.",
    responsibilities: [
      "Frontend engineering across administrative dashboards and internal tools.",
      "Backend integration — connecting consoles, services and data flows.",
      "Device management and analytics surfaces for day-to-day operations.",
      "UI modernisation of existing screens.",
      "AI/ML-related development work alongside the product team.",
    ],
    stack: ["React", "Next.js", "Node.js", "REST APIs", "MongoDB", "AI / ML"],
    links: [],
  },
  {
    id: "ieee-cis",
    index: "02",
    company: "IEEE Computational Intelligence Society, Kolkata",
    role: "Embedded Systems Intern",
    summary:
      "Worked on an autonomous vehicle prototype — vision, firmware and sensors brought together on a microcontroller.",
    responsibilities: [
      "ESP32-S3 firmware for the vehicle platform.",
      "YOLOv5n model work for computer-vision-based detection.",
      "Sensor integration and the plumbing between vision, motors and control.",
    ],
    stack: ["ESP32-S3", "YOLOv5n", "Computer Vision", "Sensor Integration", "Embedded C"],
    links: [],
  },
];

/* ---------------- projects & case studies ---------------- */

export type CaseSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** Short editorial category stamp, e.g. "AI PRODUCT · SOLO BUILD". */
  category: string;
  /** Year shown on the editorial spread. */
  year: string;
  strapline: string;
  role: string;
  problem: string;
  outcome: string;
  stack: string[];
  accent: "moss" | "clay" | "ochre" | "skye";
  links: { demo?: string; github?: string };
  facts: { label: string; value: string }[];
  /**
   * Real screenshot path when one exists. Projects without a public
   * screenshot render as typographic plates instead — never fake art.
   */
  image?: string;
  imageAlt?: string;
  body: CaseSection[];
};

export const PROJECTS: Project[] = [
  {
    slug: "telemetry-assistant",
    index: "02",
    title: "ZedBlox Admin Console",
    category: "IOT PLATFORM · INTERNSHIP",
    year: "2025",
    strapline: "Admin dashboards, device management, analytics and APIs.",
    role: "Full-stack development / engineering intern — frontend, backend integration, dashboards.",
    problem:
      "An administrative platform running day-to-day operations: dashboards, device management and analytics all had to stay fast, legible and dependable for the people using them all day.",
    outcome:
      "Frontend engineering and backend integration across the admin console — device management, analytics surfaces, API wiring and a UI modernisation pass, plus AI/ML-related development alongside the product team.",
    stack: ["React", "Next.js", "Node.js", "REST APIs", "MongoDB", "AI / ML"],
    accent: "moss",
    links: {},
    facts: [
      { label: "Type", value: "Admin console" },
      { label: "Context", value: "Product internship" },
      { label: "Scope", value: "Frontend + backend" },
    ],
    body: [
      {
        heading: "Context & constraints",
        paragraphs: [
          "ZedBlox is where my internship happened: an existing product with real users, real data and conventions I did not get to choose. The job was not to rewrite it — it was to extend it without breaking what already worked.",
          "That shaped every decision below: match the existing stack, keep changes reviewable, and prefer the boring option when the boring option is the one the team can maintain after I leave.",
        ],
      },
      {
        heading: "What I worked on",
        paragraphs: [
          "The work spanned both sides of the wire. On the frontend: administrative dashboards, device management screens and analytics views, plus a modernisation pass on UI that had accumulated friction over time.",
          "On the backend: integration work — endpoints, data flows and the contracts the consoles depend on.",
        ],
        bullets: [
          "Administrative dashboards and internal tooling.",
          "Device management and analytics surfaces.",
          "Backend integration and REST API work.",
          "UI modernisation of existing screens.",
          "AI/ML-related development alongside the product team.",
        ],
      },
      {
        heading: "Implementation notes",
        paragraphs: [
          "Most of the value came from consistency rather than novelty: shared components, predictable list and table behaviour, filters that survive a reload, and loading and empty states that tell the truth instead of leaving a blank panel.",
        ],
      },
      {
        heading: "Tradeoffs & what I'd improve",
        paragraphs: [
          "An internship is a finite window, so some clean-ups stayed on the wishlist. If I returned, I would push harder on automated coverage for the aggregation endpoints and on documenting the API contracts as they stand today.",
        ],
      },
    ],
  },
  {
    slug: "sophistai",
    index: "01",
    title: "SophistAI",
    category: "AI PRODUCT · FOUNDER",
    year: "2025",
    strapline: "A static syllabus, rebuilt as an explorable knowledge map.",
    role: "Solo builder — product, frontend, AI integration, launch.",
    problem:
      "A syllabus is a list; learning is a graph. Students staring at a 40-page PDF can't see how topics connect, where to start, or what they're missing — so preparation becomes rote scrolling instead of structured exploration.",
    outcome:
      "An AI-powered personal syllabus navigator that transforms academic syllabi into interactive knowledge maps and contextual learning experiences. Live at sophistai.app; winner at MLH Diversion 2K25.",
    stack: ["Next.js", "React", "AI APIs", "Interactive visualization"],
    accent: "clay",
    links: { demo: "https://sophistai.app/" },
    image: "/projects/sophistai.jpg",
    imageAlt: "SophistAI landing page — Your Personal Syllabus Navigator with the knowledge-map app preview",
    facts: [
      { label: "Status", value: "Live" },
      { label: "Built as", value: "Solo project" },
      { label: "Recognition", value: "Diversion 2K25" },
    ],
    body: [
      {
        heading: "Context & constraints",
        paragraphs: [
          "SophistAI started as a hackathon project with one unfair advantage: a sharp, narrow job-to-be-done. Not 'AI tutor for everything' — specifically, 'make my syllabus navigable'. Solo-built, so every scope decision had to survive contact with a 48-hour clock and, later, real users with real syllabi in messy formats.",
        ],
      },
      {
        heading: "Reasoning & design decisions",
        paragraphs: [
          "The core bet: the knowledge map is the product, chat is the accessory. Most study tools lead with a chatbot and bury structure; I inverted it. Upload a syllabus, get a visual graph of units and topics, then drill into any node for explanations and related concepts.",
          "I kept the AI's job small and verifiable — extract structure, explain nodes, suggest paths — rather than letting it free-form tutor. That keeps hallucinations bounded: a wrong explanation is visible next to the source topic, not hidden in a chat scroll.",
        ],
        bullets: [
          "Map-first, chat-second: structure is persistent and glanceable; conversation is contextual to a node.",
          "Progress tracking per topic so returning users see coverage, not just history.",
          "Messy-input tolerance: syllabi arrive as PDFs, photos, pasted text — parsing has to degrade gracefully.",
        ],
      },
      {
        heading: "Implementation notes",
        paragraphs: [
          "Next.js app with an interactive graph visualization, document parsing pipeline, and AI-assisted topic expansion. Performance mattered more than expected: graphs with 100+ nodes need virtualized rendering and restrained animation or mid-range phones choke. Reduced-motion users get the full map with zero animation — structure first, flourish never required.",
        ],
      },
      {
        heading: "Tradeoffs & what I'd improve",
        paragraphs: [
          "Depth beat breadth: I'd rather cover fewer syllabi formats excellently than many poorly. Next I'd add spaced-repetition scheduling tied to map nodes, offline-first caching for low-connectivity students, and an evaluation set of sample syllabi so parsing regressions get caught before users find them.",
        ],
      },
    ],
  },
  {
    slug: "edge-vehicle",
    index: "03",
    title: "Autonomous Vehicle Prototype",
    category: "EMBEDDED · COMPUTER VISION",
    year: "2025",
    strapline: "An embedded systems build on ESP32-S3 and YOLOv5n.",
    role: "Embedded systems internship — vision model, firmware, sensor integration.",
    problem:
      "Cloud-dependent robots stall when connectivity drops and can't react at camera frame-rate over a network round-trip. The challenge: fit real object detection and navigation onto a microcontroller with kilobytes to spare.",
    outcome:
      "An autonomous vehicle prototype combining ESP32-S3 firmware, YOLOv5n computer vision and sensor integration. Third place, Hardware Track, Status Code 1.",
    stack: ["ESP32-S3", "YOLOv5n", "Computer Vision", "Sensor Integration", "Embedded C"],
    accent: "skye",
    links: {},
    facts: [
      { label: "Hardware", value: "ESP32-S3" },
      { label: "Model", value: "YOLOv5n" },
      { label: "Result", value: "3rd, Hardware" },
    ],
    body: [
      {
        heading: "Context & constraints",
        paragraphs: [
          "Built during an embedded systems internship with IEEE Computational Intelligence Society, Kolkata. Real hardware, a short window, and a budget of kilobytes and milliamps — the ESP32-S3 has just enough headroom for a small vision model if nothing else wastes it.",
        ],
      },
      {
        heading: "Reasoning & design decisions",
        paragraphs: [
          "The vehicle needed three things to agree with each other: what the camera sees, what the firmware decides, and what the sensors report. YOLOv5n handles detection on-device; sensor integration supplies the rest of the picture, so a missed detection does not immediately mean a collision.",
        ],
        bullets: [
          "YOLOv5n for computer-vision-based detection on the vehicle.",
          "ESP32-S3 firmware as the single control loop.",
          "Sensor integration between vision, motors and control.",
        ],
      },
      {
        heading: "Implementation notes",
        paragraphs: [
          "Firmware in Embedded C ties camera inference, motor control and sensor reads into one deterministic loop. Most of the work was tuning: thresholds and timing interact, so I changed one variable at a time and logged everything.",
        ],
      },
      {
        heading: "Tradeoffs & what I'd improve",
        paragraphs: [
          "A small model loses accuracy on occluded objects — fine for obstacle classes, risky for finer ones. Next iteration: temporal smoothing across frames to settle flickering detections, and a proper power budget with sleep states between inference bursts.",
        ],
      },
    ],
  },
  {
    slug: "manimate",
    index: "04",
    title: "Manimate",
    category: "AI EDUCATION · AGENTIC PIPELINE",
    year: "2026",
    strapline: "Any topic in, a narrated Manim lesson out.",
    role: "Solo builder — pipeline architecture, LLM orchestration, rendering.",
    problem:
      "Explanatory video lessons are expensive to make by hand, and off-the-shelf AI video tools produce slides with a voiceover — not actual animated explanations that follow the maths.",
    outcome:
      "An agentic AI education platform that plans a lesson, researches the topic, writes and executes Manim animation code, narrates it with TTS, stitches the footage, and quizzes the viewer — correcting itself from tracebacks instead of failing.",
    stack: ["Next.js", "TypeScript", "Python", "Manim", "LLM APIs", "FFmpeg"],
    accent: "skye",
    links: { github: "https://github.com/Rupsha-Das/manimate" },
    facts: [
      { label: "Output", value: "Manim video" },
      { label: "Voice", value: "Kokoro TTS" },
      { label: "Correction", value: "Traceback-aware" },
    ],
    body: [
      {
        heading: "Context & constraints",
        paragraphs: [
          "Manimate started from a simple observation: the hard part of an educational video is not the writing, it is the animation. Manim gives mathematical precision but demands code; most learners have neither the time nor the toolchain. The goal was a pipeline that treats lesson creation as an agentic engineering problem, not a prompt-and-pray one.",
        ],
      },
      {
        heading: "Reasoning & design decisions",
        paragraphs: [
          "The pipeline is staged on purpose: lesson planning, web research, multi-provider LLM generation, code execution, traceback-aware self-correction, Manim rendering, Kokoro TTS narration, FFmpeg stitching, then AI-generated quizzes. Each stage has a narrow contract, so a failure is legible and retryable instead of collapsing the whole run.",
          "Self-correction is the load-bearing idea. Generated animation code fails constantly on the first attempt; reading the traceback and regenerating — rather than restarting — is what makes the system feel reliable.",
        ],
        bullets: [
          "Staged pipeline: plan → research → generate → execute → correct → render → narrate → stitch.",
          "Multi-provider LLM generation so quality, cost and latency can be compared per stage.",
          "Quizzes generated from the same lesson plan, so assessment tracks the content actually taught.",
        ],
      },
      {
        heading: "Tradeoffs & what I'd improve",
        paragraphs: [
          "Rendering is the bottleneck: Manim runs are slow and CPU-hungry, so a long lesson costs real compute. Next iteration would add a render queue with caching of unchanged scenes, tighter budgets on how much research each lesson may do, and a human review step before anything is published.",
        ],
      },
    ],
  },
  {
    slug: "veda-assessment",
    index: "05",
    title: "Veda Assessment",
    category: "PRODUCT · FRONTEND",
    year: "2025",
    strapline: "Assessments designed for focus, not anxiety.",
    role: "Frontend builder — interaction design, assessment flow, responsive UI.",
    problem:
      "Most assessment UIs feel like interrogation software: cluttered, jittery, punitive. Test-takers split attention between the questions and the interface — and the interface always wins.",
    outcome:
      "A calm, responsive assessment platform with a clear question flow, honest progress, and zero interface friction between the candidate and the content.",
    stack: ["React", "JavaScript", "Responsive UI"],
    accent: "ochre",
    links: { demo: "https://veda-assessment.vercel.app/", github: "https://github.com/Rupsha-Das/veda-assessment" },
    // No published screenshot on file — renders as a typographic plate.
    facts: [
      { label: "Feel", value: "Calm" },
      { label: "Layout", value: "Responsive" },
      { label: "Status", value: "Live" },
    ],
    body: [
      {
        heading: "Context & constraints",
        paragraphs: [
          "A self-directed build to explore a thesis: assessment software should lower cognitive load, not add to it. Single-page web app, no backend ceremony — the entire quality bar lives in the interaction details.",
        ],
      },
      {
        heading: "Reasoning & design decisions",
        paragraphs: [
          "Every choice serves focus: one question on screen, progress as a quiet bar rather than a countdown scream, generous touch targets, full keyboard operability. State transitions are instant — no spinners where none are needed — and nothing moves unexpectedly while reading.",
        ],
        bullets: [
          "Keyboard-first flow: tab order mirrors the test order; answers selectable without a mouse.",
          "Honest progress: position shown plainly, no dark patterns, no fake urgency.",
          "Readable at 320px and at desktop: fluid type, stacked actions, no clipped controls.",
        ],
      },
      {
        heading: "Tradeoffs & what I'd improve",
        paragraphs: [
          "It's a frontend without a backend story: real deployments need auth, anti-tamper timing, and result persistence. I'd add those behind the same calm UI, plus screen-reader announcements for question changes and a proper review-before-submit pass.",
        ],
      },
    ],
  },
  {
    slug: "animescape",
    index: "06",
    title: "AnimeScape",
    category: "MUSIC EXPERIENCE · FULL-STACK",
    year: "2025",
    strapline: "An anime music player and radio experience with its own weather.",
    role: "Full-stack builder — player engine, local catalog, APIs, atmospheric UI.",
    problem:
      "Anime music players are usually thin wrappers around a streaming link: no catalog of their own, no search, and no sense of place. The brief to myself was to build the whole experience — library, playback, and atmosphere — without depending on someone else's API keys.",
    outcome:
      "A complete player: play/pause, shuffle, repeat, seek, volume, searchable playlists over a local catalog, optional YouTube Data API search, JSON APIs for songs, playlists, wallpapers, quotes and listener counts, plus animated snow, rain and sakura effects.",
    stack: ["JavaScript", "TypeScript", "Node.js", "Express.js", "CSS"],
    accent: "moss",
    links: {
      demo: "https://anime-delta-ecru.vercel.app/",
      github: "https://github.com/Rupsha-Das/Anime",
    },
    // No published screenshot on file — renders as a typographic plate.
    facts: [
      { label: "Catalog", value: "Local, keyless" },
      { label: "Effects", value: "Snow · rain · sakura" },
      { label: "APIs", value: "Songs · playlists · quotes" },
    ],
    body: [
      {
        heading: "Context & constraints",
        paragraphs: [
          "A personal build to answer a design question: how much of a music product is the catalogue, and how much is the feeling? Keeping the catalogue local meant no API keys, no rate limits, and a player that works the moment it loads — the tradeoff is curation responsibility, which suits a personal project.",
        ],
      },
      {
        heading: "Reasoning & design decisions",
        paragraphs: [
          "Playback state lives in one engine with a strict command surface — play, pause, shuffle, repeat, seek, volume — so the UI, keyboard shortcuts and playlist views all drive the same source of truth. Search and playlists read from JSON APIs served by Express, which keeps the front end dumb and the data swappable.",
          "Atmosphere is treated as a first-class layer: snow, rain and sakura are independent of playback, so they can be switched without touching audio state, and reduced-motion users get the player without the weather.",
        ],
        bullets: [
          "One playback engine, many views — no duplicated audio state.",
          "Local catalog with optional YouTube search layered on top, not bolted in.",
          "Ambient effects decoupled from playback and disabled under prefers-reduced-motion.",
        ],
      },
      {
        heading: "Tradeoffs & what I'd improve",
        paragraphs: [
          "A keyless catalogue means manual curation and no long-tail search. Next: a small ingestion script with metadata normalisation, offline caching for low-connectivity listeners, and per-playlist persistence so the library survives a refresh.",
        ],
      },
    ],
  },
];

/* ---------------- skills by capability ---------------- */

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  items: string[];
  footnote?: string;
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend engineering",
    blurb: "Interfaces that stay fast and readable on real devices.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "Framer Motion", "Radix UI", "HTML", "CSS"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    blurb: "Small, honest services with predictable contracts.",
    items: ["Node.js", "Express.js", "REST APIs", "Python", "Django", "Flask", "RBAC & auth flows", "OTP-protected actions"],
  },
  {
    id: "data-cloud",
    title: "Databases & cloud",
    blurb: "Data shaped close to the store, shipped lean.",
    items: ["MongoDB", "Aggregation pipelines", "SQL", "MySQL", "Docker", "AWS", "Streaming exports (CSV/PDF)"],
  },
  {
    id: "ai",
    title: "AI-assisted products",
    blurb: "Models wired into products with grounding and refusal behavior.",
    items: ["LLM application design", "OpenAI", "Gemini", "Document intelligence", "Conversational analytics", "Computer vision", "YOLOv5", "TensorFlow"],
  },
  {
    id: "mobile-embedded",
    title: "Mobile & embedded",
    blurb: "Touch-first thinking; compute where the user is.",
    items: ["Mobile-first responsive web", "Touch & offline patterns", "ESP32-S3", "Edge AI", "Sensor fusion", "Embedded C"],
    footnote: "Native mobile apps are a current learning edge — the responsive/PWA instincts transfer.",
  },
  {
    id: "quality",
    title: "Testing, performance & observability",
    blurb: "The unglamorous parts that decide whether software survives contact with users.",
    items: ["Performance budgets", "Payload & query optimization", "Activity logging", "Analytics instrumentation", "Accessible QA (keyboard, SR, contrast)"],
  },
  {
    id: "product",
    title: "Product & collaboration",
    blurb: "How I work with people, not just code.",
    items: ["Product thinking", "UX writing", "Content & outreach", "Community building", "PR & launch basics", "Figma", "Git & GitHub", "Linux", "FFmpeg"],
  },
];

/* ---------------- proof (factual, from prior site) ---------------- */

export type Proof = { value: string; label: string; note: string };

export const PROOF: Proof[] = [
  { value: "WIN", label: "MLH Diversion 2K25", note: "Hackathon winner — SophistAI" },
  { value: "3RD", label: "Status Code 1 — Hardware track", note: "Autonomous vehicle prototype" },
];

/* ---------------- social proof ----------------
 * No third-party quotes are on file, so none are invented here.
 * The section invites verifiable recommendations instead.
 */
export const SOCIAL_PROOF_NOTE = {
  heading: "References, not adjectives",
  body: "I haven't collected written testimonials yet — and I'd rather show you an empty shelf than a fabricated quote. The fastest reference check: talk to my collaborators on LinkedIn, or ask me for an intro to someone I've shipped with.",
  cta: { label: "Connect on LinkedIn", href: "https://www.linkedin.com/in/rupsha-das-b6b5a8253/" },
} as const;

/* ---------------- about page ---------------- */

export const ABOUT = {
  intro: [
    "I'm Rupsha — a software developer who likes taking an idea from first concept to a working product. Most of that happens on the web (React, Next.js, Node), but I've also built AI-assisted products and an autonomous vehicle prototype, because I learn fastest by building across the stack.",
    "I'm completing a B.Tech in Computer Science & Engineering (University of Kalyani, batch 2022–2026), and my internship work has been hands-on: full-stack development at ZedBlox, and embedded systems with IEEE Computational Intelligence Society, Kolkata.",
  ],
  philosophy: [
    {
      title: "Reliability is a feature",
      body: "Software that works on demo day and breaks on day 30 is a failed demo with extra steps. I design for the boring days: predictable APIs, honest error states, and behavior that doesn't depend on perfect networks.",
    },
    {
      title: "Explain the why, not just the what",
      body: "Every technical decision in my case studies comes with its reasoning and tradeoffs. 'We used X' is trivia; 'we chose X over Y because…' is engineering.",
    },
    {
      title: "Small surface, deep quality",
      body: "I'd rather ship three flows that feel inevitable than thirty that feel generated. Constraint is a design tool.",
    },
  ],
  problems: [
    "Messy real-world data that needs to become legible answers (telemetry, documents, syllabi).",
    "Interfaces where calm matters — assessments, dashboards, diagnostics.",
    "Systems that must work on-device and offline, not just on fiber.",
    "Products where the AI must be grounded, cited, and willing to say 'I don't know'.",
  ],
  collaboration: [
    "I communicate in writing first: short RFCs, clear PR descriptions, honest status updates.",
    "I prefer small teams with direct user contact — the shorter the feedback loop, the better the product.",
    "I review code for readability over cleverness and leave codebases easier than I found them.",
  ],
  facts: [
    { k: "Degree", v: "B.Tech, Computer Science & Engineering (2022–2026)" },
    { k: "Institution", v: "University of Kalyani" },
    { k: "Focus", v: "Artificial intelligence, full-stack engineering, digital products" },
    { k: "Community", v: "Hack4Bengal" },
  ],
  rightNow: [
    "Hardening full-stack fundamentals: API design, Postgres-flavored data modeling, caching.",
    "Learning native mobile properly — the touch instincts are there, the platform depth is next.",
    "Writing more: turning build notes into case studies like the ones on this site.",
  ],
} as const;

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/* ---------------- studio playbox ---------------- */

/**
 * Favorite song. No audio is bundled or redistributed: `audioUrl` stays
 * empty until a licensed file is provided, and the player gracefully
 * falls back to clearly-labeled official external links.
 */
export const SONG = {
  title: "Suzume",
  artist: "RADWIMPS feat. Toaka",
  note: "My debugging loop song — start it when a bug looks impossible, and it usually surrenders by the second chorus.",
  audioUrl: "",
  links: [
    { label: "YouTube", href: "https://www.youtube.com/results?search_query=RADWIMPS+Toaka+Suzume+official" },
    { label: "Spotify", href: "https://open.spotify.com/search/RADWIMPS%20Toaka%20Suzume" },
  ],
} as const;

/** Short personal note for the "Bored? Try something." menu. */
export const PERSONAL_NOTE = {
  title: "A note, taped to the monitor",
  body: "Most of this site was built between midnight and 2am, fueled by chai and an unreasonable love for tiny details. If something delights you here, tell me — that's the whole point of a personal studio.",
} as const;

/* ==========================================================================
   EDITORIAL IDENTITY — the single source of truth for the redesigned site.
   Every hero line, marquee, annotation and stamp reads from here; nothing
   below hardcodes personal details in a component.
   ========================================================================== */

export const IDENTITY = {
  /** Displayed name (matches LinkedIn / GitHub / CV). */
  name: "Rupsha Das",
  first: "Rupsha",
  /** Hero kicker, above the PORTFOLIO word. */
  kicker: "AI ENGINEER / FULL-STACK DEVELOPER",
  /** Hero annotation pointing at the illustrated portrait. */
  annotation: "RUPSHA DAS",
  /** Editorial statement lines used around the black section. */
  statements: [
    "BUILDING IDEAS INTO PRODUCTS.",
    "CODE. CREATE. EXPERIMENT.",
    "FROM CONCEPT TO EXECUTION.",
  ],
  /** Decorative marks under the hero wordmark. */
  marks: ["✳", "✦", "✱"],
  tagline: "I take ideas from first concept to a working product.",
} as const;

/** The signature black torn-paper marquee — four identities, verbatim. */
export const BLACK_MARQUEE: string[] = [
  "AI ENGINEER",
  "FULL-STACK DEVELOPER",
  "PRODUCT BUILDER",
  "CREATIVE TECHNOLOGIST",
];

/** Personal information strip — words alternating with ✳ separators. */
export const INFO_STRIP: string[] = [
  "RUPSHA DAS",
  "AI ENGINEER",
  "FULL-STACK DEVELOPER",
  "B.TECH CSE — UNIVERSITY OF KALYANI",
  "SOPHISTAI",
  "PRODUCT BUILDER",
  "ALWAYS BUILDING",
];

/** Exactly what is on record — nothing else is displayed. */
export const EDUCATION = {
  degree: "B.Tech — Computer Science and Engineering",
  school: "University of Kalyani",
  batch: "2022 – 2026",
} as const;

export type SkillItem = { name: string; icon?: string };
export type SkillCategory = { id: string; label: string; items: SkillItem[] };

/**
 * Skill badges for the introduction. `icon` maps to an SVG in
 * /public/tech (simple-icons, MIT). Items without an icon render as
 * text-only chips — nothing is invented to fill a gap.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    items: [
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Redux Toolkit", icon: "redux" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express.js", icon: "express" },
      { name: "Flask", icon: "flask" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "ai",
    label: "AI / Machine Learning",
    items: [
      { name: "Machine Learning", icon: "tensorflow" },
      { name: "NLP" },
      { name: "TensorFlow.js", icon: "tensorflow" },
      { name: "MediaPipe", icon: "mediapipe" },
      { name: "Computer Vision", icon: "opencv" },
      { name: "AI Integration" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Figma", icon: "figma" },
      { name: "VS Code", icon: "visualstudiocode" },
      { name: "Docker", icon: "docker" },
    ],
  },
];

export type Achievement = { value: string; title: string; note: string };

/**
 * Only the three that are on record. Anything else would be invented,
 * so nothing else is listed.
 */
export const ACHIEVEMENTS: Achievement[] = [
  { value: "1ST", title: "MLH Diversion 2K25", note: "Hackathon winner — with SophistAI" },
  { value: "3RD", title: "Status Code 1", note: "Third place — Hardware Track" },
  { value: "H4B", title: "Hack4Bengal", note: "Community involvement" },
];

/** "Beyond the Code" interests. */
export const INTERESTS: string[] = [
  "Artificial intelligence",
  "Product development",
  "Creative technology",
  "UI/UX design",
  "Building startups",
  "Experimenting with new technologies",
  "Creating useful digital experiences",
];

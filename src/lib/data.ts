export interface Companion {
  id: "koji" | "mochi" | "kai";
  name: string;
  species: string;
  title: string;
  imageSrc: string;
  accentHex: string;
  speechBubbles: string[];
  bio: string;
  role: string;
  gear: string;
  mantra: string;
}

export const COMPANIONS: Record<string, Companion> = {
  koji: {
    id: "koji",
    name: "Koji",
    species: "Cyber Panda",
    title: "Systems architect",
    imageSrc: "/mascots/koji.jpg",
    accentHex: "#06b6d4",
    bio: "Koji is a panda who looks after the studio's technical side.",
    role: "Web applications and browser-based security tools",
    gear: "Black hoodie and a bamboo latte tumbler",
    mantra: "Build systems that are predictable and easy to use.",
    speechBubbles: [
      "Welcome to Craft Studio. Take a look around.",
      "I work on web applications and browser-based tools.",
      "Open a project to see what went into it.",
      "Choose another companion whenever you like.",
    ],
  },
  mochi: {
    id: "mochi",
    name: "Mochi",
    species: "Zen Capybara",
    title: "Reliability engineer",
    imageSrc: "/mascots/mochi.jpg",
    accentHex: "#f59e0b",
    bio: "Mochi is a capybara who represents the work of keeping services reliable.",
    role: "Service monitoring and database reliability",
    gear: "Knitted sweater and a yuzu resting on her head",
    mantra: "Stay calm, check the service, and fix the cause.",
    speechBubbles: [
      "Take your time exploring the studio.",
      "I focus on monitoring and reliability.",
      "Open a project to learn more about it.",
      "Choose another companion whenever you like.",
    ],
  },
  kai: {
    id: "kai",
    name: "Kai",
    species: "Kitsune Fox",
    title: "Creative technologist",
    imageSrc: "/mascots/kai.jpg",
    accentHex: "#a855f7",
    bio: "Kai is a fox who represents the studio's interactive projects.",
    role: "Interactive graphics, audio, and games",
    gear: "Headphones and a handheld game console",
    mantra: "Make the interface clear, responsive, and enjoyable to use.",
    speechBubbles: [
      "Try the arcade if you want to play.",
      "I work on interactive graphics and games.",
      "Open a project to see how it works.",
      "Choose another companion whenever you like.",
    ],
  },
};

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  url: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "utilities",
    title: "Developer tools",
    subtitle: "Browser-based developer utilities",
    category: "Developer tools",
    description: "A collection of browser tools for formatting text, testing regular expressions, hashing data, converting timestamps, and working with cron schedules.",
    highlights: [
      "Processes tool inputs in the browser",
      "Includes a regular expression visualizer",
      "Uses Cloudflare Workers for routing",
    ],
    stack: ["Next.js 16", "Cloudflare Workers", "WebCrypto API", "OpenNext", "Tailwind CSS"],
    url: "https://utils.anuraaggrao.com",
  },
  {
    id: "analytics-hub",
    title: "Analytics Hub",
    subtitle: "Website analytics for portfolio projects",
    category: "Infrastructure",
    description: "A lightweight analytics service for the portfolio websites. It stores visit and performance data in D1 and uses a custom domain.",
    highlights: [
      "Collects site visits and performance measurements",
      "Stores data in a D1 database",
      "Provides dashboards for the connected sites",
    ],
    stack: ["Cloudflare Workers", "Cloudflare D1 (SQLite)", "Wrangler", "Web Standards"],
    url: "https://analytics.anuraaggrao.com",
  },
  {
    id: "voltwatch",
    title: "VoltWatch: Battery Tracking",
    subtitle: "Mobile battery health and charging history",
    category: "Battery tracking",
    description: "A dashboard for mobile battery health, discharge, and charging data. An Android app sends measurements to a service that stores and displays them.",
    highlights: [
      "Receives battery updates from Android",
      "Stores battery history in SQLite",
      "Supports Google and Firebase sign-in",
    ],
    stack: ["Node.js", "Express", "SQLite", "Firebase Auth", "Chart.js", "Docker"],
    url: "https://volt.anuraaggrao.com",
  },
  {
    id: "context-0",
    title: "Context0: Adaptive Quiz",
    subtitle: "Quizzes and spaced repetition",
    category: "Web applications",
    description: "A quiz app that tracks answers, streaks, and topics to revisit. It uses a Python API and PostgreSQL database.",
    highlights: [
      "Organizes quizzes by category",
      "Tracks streaks and topics to review",
      "Stores account and quiz data in PostgreSQL",
    ],
    stack: ["Python FastAPI", "PostgreSQL", "SQLAlchemy", "React + Vite", "TailwindCSS", "Docker"],
    url: "https://quiz.anuraaggrao.com",
  },
  {
    id: "music-stuff",
    title: "Audio Visualizer",
    subtitle: "Browser audio and graphics",
    category: "Audio and graphics",
    description: "A browser-based audio player with visualizations that respond to sound.",
    highlights: [
      "Includes several audio visualizations",
      "Uses the Web Audio API to analyze sound",
      "Provides presets and a sleep timer",
    ],
    stack: ["React", "Web Audio API", "HTML5 Canvas", "TypeScript", "Tailwind CSS"],
    url: "https://music.anuraaggrao.com",
  },
  {
    id: "tetris-mobile-clone",
    title: "Tetra Overflow Ultra",
    subtitle: "A canvas puzzle game for mobile",
    category: "Games",
    description: "A mobile-friendly puzzle game with touch controls, synthesized sound, and progressively harder levels.",
    highlights: [
      "Supports swipe controls",
      "Generates its own sound effects",
      "Includes a time-slowing game mode",
    ],
    stack: ["JavaScript", "HTML5 Canvas", "Web Audio API", "PWA"],
    url: "https://tetra.anuraaggrao.com",
  },
  {
    id: "status-site",
    title: "Service Status",
    subtitle: "Availability checks and incident history",
    category: "Monitoring",
    description: "A status page that checks portfolio services and shows availability, response times, and incidents.",
    highlights: [
      "Checks services on a schedule",
      "Shows response-time history",
      "Includes an incident timeline",
    ],
    stack: ["Next.js 15", "Procedural Shaders", "TailwindCSS", "Spotify API", "Cloudflare"],
    url: "https://status.anuraaggrao.com",
  },
  {
    id: "countdown",
    title: "EpiCountdown Tracker",
    subtitle: "TV and anime release schedule",
    category: "Web applications",
    description: "A countdown for upcoming TV and anime releases using schedule information from TVmaze and Jikan.",
    highlights: [
      "Combines information from two schedule APIs",
      "Saves selected shows in local storage",
      "Displays release times in a countdown",
    ],
    stack: ["TypeScript", "REST APIs", "Local Storage", "Tailwind CSS"],
    url: "https://countdown.anuraaggrao.com",
  },
  {
    id: "fidget-toys",
    title: "Interactive experiments",
    subtitle: "Small interactive physics experiments",
    category: "Interactive experiments",
    description: "A collection of small interactions, including spring physics, bubble wrap, and kinetic dials, with sound generated in the browser.",
    highlights: [
      "Includes several physics-based interactions",
      "Generates short sounds with the Web Audio API",
      "Works with touch and mouse",
    ],
    stack: ["HTML5 Canvas", "Physics Math", "Web Audio API", "Tailwind CSS"],
    url: "https://fidget.anuraaggrao.com",
  },
  {
    id: "kei-ai",
    title: "Project Kei: AI Assistant",
    subtitle: "Voice interface and Obsidian memory",
    category: "AI tools",
    description: "A personal AI assistant that uses an Obsidian vault for notes and supports voice input and speech output.",
    highlights: [
      "Finds notes through a set of linked indexes",
      "Supports push-to-talk and spoken responses",
      "Connects the assistant to tools",
    ],
    stack: ["Gemini Flash", "Python", "Obsidian Vault", "Kokoro TTS", "WebSockets"],
    url: "https://anuraaggrao.com",
  },
];

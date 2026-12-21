export type ProjectArtKind =
  | "earshot"
  | "sparebar"
  | "paisa"
  | "harness"
  | "pos"
  | "vectors"
  | "research"
  | "terminal"
  | "rahi"
  | "publishing"
  | "backend"
  | "pantry"
  | "slm"
  | "recall";
export interface Project {
  id: string;
  name: string;
  github: string;
  live: string;
  desc: string;
  summary: string;
  tech: string[];
  type: string;
  art: ProjectArtKind;
  status: string;
  featured: boolean;
}
// Refreshed from owned GitHub repositories, live product sites, and the supplied résumé.
export const contentUpdated = "27 October 2026";
export const projects: Project[] = [
  {
    id: "sparebar",
    name: "Sparebar",
    github: "",
    live: "https://sparebar.xyz",
    desc: "you make a character once, from photos or just by describing them. then you make ugc style photos, videos and product ads, and it's the same face every time, not some random cousin. 55 models to pick from, it tells you the credits before you run anything, and if it fails you get them back.",
    tech: ["Next.js", "Supabase", "Cloudflare R2", "Dodo Payments"],
    type: "Products",
    art: "sparebar",
    status: "live",
    summary: "make a character once, get the same face in every photo, video and ad.",
    featured: true,
  },
  {
    id: "recall",
    name: "Recall",
    github: "",
    live: "",
    desc: "press ⌥space and type something vague, like that pdf about visa rules. it goes through your files, screenshots and clipboard history, by words and by meaning. everything stays on your mac. no cloud, no account, no telemetry, nothing.",
    tech: ["Swift", "macOS", "Local search"],
    type: "Products",
    art: "recall",
    status: "mac app, free and pro",
    summary: "you remember something vaguely. it finds it.",
    featured: true,
  },
  {
    id: "slm",
    name: "slm",
    github: "https://github.com/rishabhguptajs/slm",
    live: "",
    desc: "a normal transformer keeps getting heavier the longer it runs, and i didn't like that. i train small ones from scratch on my macbook air with mlx. yes, the air. my hybrid (gated deltanet plus a layer of my own) beats a same size transformer at 13.8m parameters on held out text, gets 44% of tool calls fully correct against 38%, and stays around 1 mb of state where the transformer goes to 805 mb at 32k tokens.",
    tech: ["Python", "MLX", "Gated DeltaNet"],
    type: "Research",
    art: "slm",
    status: "open source",
    summary: "tiny language models that don't get heavier the longer they run.",
    featured: true,
  },
  {
    id: "earshot",
    name: "Earshot",
    github: "https://github.com/rishabhguptajs/earshot",
    live: "https://raegent.com/earshot",
    desc: "a terminal coding agent that actually listens. you set the scope, it asks before doing stuff, and you can steer it while it's working. remembers across sessions, works with 19 providers, has an inline ui, a headless mode and editor integrations, plus mcp, skills, hooks and subagents. public beta rn.",
    tech: ["TypeScript", "Node.js", "Ink", "MCP", "ACP"],
    type: "AI agents",
    art: "earshot",
    status: "Public beta",
    summary: "a coding agent that does what you asked. only that.",
    featured: true,
  },
  {
    id: "paisatrack",
    name: "PaisaTrack",
    github: "https://github.com/rishabhguptajs/finance-tracker",
    live: "https://finance-tracker-omega-azure-42.vercel.app",
    desc: "my money tracker. you type an expense in plain english and it gets categorised. budgets, charts, and it catches the subscriptions you forgot about. you can ask it stuff too: the model only picks which data to look at, the server does the maths. no made up numbers. built it for me, single user.",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "LLM tool-calling",
    ],
    type: "Products",
    art: "paisa",
    status: "Personal finance PWA",
    summary: "type where the money went. it does the maths, not the model.",
    featured: true,
  },
  {
    id: "toolharness",
    name: "toolharness",
    github: "https://github.com/rishabhguptajs/toolharness",
    live: "https://pypi.org/project/toolharness/",
    desc: "an open source harness that checks how reliable coding agents like claude code, cursor and codex are at tool calls. eight kinds of failures, plain detectors plus a separate llm judge, bfcl validation, json reports, an html dashboard and a ci gate to catch it quietly getting worse. it's on pypi.",
    tech: ["Python", "LLM-as-Judge", "BFCL", "PyPI", "CI"],
    type: "Developer tools",
    art: "harness",
    status: "Published on PyPI",
    summary: "is your coding agent calling tools properly? check, don't guess.",
    featured: true,
  },
  {
    id: "china-bazar-pos",
    name: "China Bazar POS",
    github: "",
    live: "",
    desc: "four stores were still running on an ancient vb6 and ms access app. i rebuilt it as an offline first windows app, 12 modules: billing, inventory, purchasing, loyalty, shifts and more. double entry accounting, 50+ pdf and excel reports, barcode scanning, argon2id logins, and every store keeps its own local database.",
    tech: ["Tauri v2", "React", "TypeScript", "SQLite", "Drizzle", "Rust"],
    type: "Business systems",
    art: "pos",
    status: "Private client project",
    summary: "four stores were on vb6. not anymore.",
    featured: true,
  },
  {
    id: "pgvec-studio",
    name: "pgvec-studio",
    github: "https://github.com/rishabhguptajs/pgvec-studio",
    live: "https://pgvec.raegent.com",
    desc: "a local visual explorer for pgvector embeddings in postgres. umap squashes the vectors into a 2d map, then you can do k-nn search, filter on metadata and check cosine similarity, and see how your data is really related.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "UMAP"],
    type: "Developer tools",
    art: "vectors",
    status: "Open source",
    summary: "actually see your embeddings, instead of vibing about them.",
    featured: true,
  },
  {
    id: "research-agent",
    name: "Research Agent",
    github: "https://github.com/rishabhguptajs/research-agent",
    live: "",
    desc: "it plans its own searches, pulls sources through tavily and writes the report. qdrant is its memory, you watch the progress live, and you can export it as a pdf at the end.",
    tech: ["TypeScript", "Next.js", "Express", "Tavily", "Qdrant", "MongoDB"],
    type: "AI agents",
    art: "research",
    status: "Open source",
    summary: "ask it something, get a report with sources.",
    featured: false,
  },
  {
    id: "promptsh",
    name: "PromptSH",
    github: "https://github.com/rishabhguptajs/promptsh",
    live: "",
    desc: "type what you want in plain english and openrouter turns it into a command, with local ollama doing autocomplete. every command goes through a whitelist and dangerous pattern checks before it runs, because obviously.",
    tech: ["JavaScript", "Node.js", "OpenRouter", "Ollama"],
    type: "Developer tools",
    art: "terminal",
    status: "Open source",
    summary: "a shell you can just talk to. it won't nuke your laptop.",
    featured: false,
  },
  {
    id: "rahi",
    name: "Rahi App",
    github: "https://github.com/rishabhguptajs/rahiapp",
    live: "https://rahiapp.vercel.app/",
    desc: "a travel app i led with a team during an ai fellowship. plans your itinerary with budgets, maps and ai suggestions. got 1,000+ waitlist signups and 200+ active users, which was pretty cool tbh.",
    tech: ["Next.js", "Express", "MongoDB", "Gemini", "MapLibre", "Clerk"],
    type: "Products",
    art: "rahi",
    status: "Team project",
    summary: "an ai trip planner we built as a team.",
    featured: false,
  },
  {
    id: "blame",
    name: "blame",
    github: "https://github.com/rishabhguptajs/Blogging-App",
    live: "https://blogwithnoworries.vercel.app",
    desc: "one of my early full stack projects. auth, writing and editing posts, and gen ai to help you draft. old, but it's mine.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Firebase"],
    type: "Products",
    art: "publishing",
    status: "Earlier work",
    summary: "an old blogging app of mine, with ai to help you write.",
    featured: false,
  },
  {
    id: "ecommerce-backend",
    name: "Scalable E-commerce Backend",
    github: "https://github.com/rishabhguptajs/scalable-ecommerce-backend",
    live: "",
    desc: "auth, role based access, rate limiting, redis caching, product crud, mail and payments. the usual, done properly.",
    tech: ["Node.js", "Express", "TypeScript", "MongoDB", "Redis", "Docker"],
    type: "Business systems",
    art: "backend",
    status: "Earlier work",
    summary: "all the boring backend stuff behind an online store.",
    featured: false,
  },
  {
    id: "pantry",
    name: "AI Pantry Tracker",
    github: "https://github.com/rishabhguptajs/ai-pantry-tracker",
    live: "https://aipantrytracker.vercel.app/",
    desc: "tracks your ingredients and suggests recipes with ai. next.js and firebase, built during an ai fellowship.",
    tech: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS"],
    type: "Products",
    art: "pantry",
    status: "Earlier work",
    summary: "what's in the kitchen, and what can you make with it.",
    featured: false,
  },
];

export const funProjects = [
  {
    name: "wren",
    github: "https://github.com/rishabhguptajs/wren",
    live: "",
    desc: "a hinglish voice buddy that runs fully on my mac. nothing goes anywhere. text chat works. the mic is flaky and i haven't fixed it yet, still an experiment.",
    tech: ["Python", "MLX", "SwiftUI", "Experiment"],
  },
  {
    name: "littleworld",
    github: "https://github.com/rishabhguptajs/littleworld",
    live: "https://littleworld-lemon.vercel.app",
    desc: "a tiny world in your browser where creatures with neural net brains hunt, graze, make babies and mutate. i scripted none of it. click one and watch its brain fire, it's weirdly fun.",
    tech: ["JavaScript", "Canvas 2D", "Neural nets"],
  },
  {
    name: "Neural nets / NumPy notebook",
    github: "https://github.com/rishabhguptajs/neural_nets",
    live: "",
    desc: "me learning numpy from the arrays up. neural nets are next, ig.",
    tech: ["Python", "NumPy", "Learning notes"],
  },
  {
    name: "bolt.rishabh",
    github: "https://github.com/rishabhguptajs/bolt.rishabh",
    live: "",
    desc: "my take on bolt.new: you type a prompt, it tries to give you a react and node project. tries.",
    tech: ["TypeScript", "AI code generation", "Prototype"],
  },
];

export const technologies = [
  {
    name: "AI Agents",
  },
  {
    name: "LLM Tool-Calling",
  },
  {
    name: "Generative AI",
  },
  {
    name: "CopilotKit",
  },
  {
    name: "OpenAI API",
  },
  {
    name: "TypeScript",
  },
  {
    name: "React",
  },
  {
    name: "Next.js",
  },
  {
    name: "Node.js",
  },
  {
    name: "Express",
  },
  {
    name: "Laravel",
  },
  {
    name: "PostgreSQL",
  },
  {
    name: "pgvector",
  },
  {
    name: "MySQL",
  },
  {
    name: "MongoDB",
  },
  {
    name: "Redis",
  },
  {
    name: "Supabase",
  },
  {
    name: "Docker",
  },
  {
    name: "TanStack Query",
  },
  {
    name: "Zustand",
  },
  {
    name: "Tailwind CSS",
  },
  {
    name: "shadcn/ui",
  },
];

export const languages = ["JavaScript", "TypeScript", "PHP", "Python", "Java"];

export const tools = [
  "Git & GitHub",
  "GitHub Actions",
  "Postman",
  "Docker Compose",
  "Claude Code",
  "Cursor IDE",
];

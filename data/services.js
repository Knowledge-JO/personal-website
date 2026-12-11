/**
 * Client-facing offer: what I sell, how an engagement starts, and what it
 * costs. Edit prices here; set `showPrices` to false to hide every figure on
 * the site and show "Priced on a call" instead.
 */

export const showPrices = true;

/**
 * Optional scheduling link (Cal.com, Calendly, …). While it is empty, every
 * "Book a call" button goes to the contact form on the home page (/#contact).
 */
export const bookingUrl = "";

export const bookCallHref = bookingUrl || "/#contact";

export const services = [
  {
    index: "01",
    title: "Backend engineering",
    lead: "The part of your product that has to be right.",
    body: "APIs and integrations, database design, auth and payments, background jobs, and the performance and maintenance work that keeps a live product healthy.",
    deliverables: [
      "REST and GraphQL APIs in NestJS or Express",
      "Payment and third-party integrations",
      "Database design, migrations and queues",
      "Performance fixes and ongoing upkeep",
    ],
    tags: ["Node.js", "NestJS", "PostgreSQL", "Redis", "BullMQ"],
    accent: "violet",
  },
  {
    index: "02",
    title: "AI integration",
    lead: "AI features that work inside your real product.",
    body: "Assistants and chatbots, LLM features, Model Context Protocol servers and workflow automation, built so the model only ever acts with the user's own permissions.",
    deliverables: [
      "Assistants that use your product's data and actions",
      "MCP servers and tool layers for your API",
      "Retrieval (RAG) on your own content",
      "Cost control with caching and token metering",
    ],
    tags: ["Anthropic Claude", "OpenAI", "MCP", "pgvector", "RAG"],
    accent: "magenta",
  },
  {
    index: "03",
    title: "Full-stack product work",
    lead: "From an idea or a half-built MVP to something live.",
    body: "Next.js and React apps, SaaS MVPs, wiring the front end to the backend, and deployment, so one engineer can carry a feature from database to screen.",
    deliverables: [
      "Next.js apps and dashboards",
      "SaaS MVPs, front to back",
      "Front end wired to new or existing APIs",
      "Deployment and CI",
    ],
    tags: ["Next.js", "React", "TypeScript", "Expo", "Vercel"],
    accent: "lime",
  },
];

/** How an engagement runs, in order. */
export const steps = [
  {
    step: "01",
    title: "15-minute call",
    body: "You tell me what's slowing the product down. I ask questions and tell you honestly whether I'm the right fit.",
  },
  {
    step: "02",
    title: "Paid pilot",
    body: "One well-scoped job over 1 to 2 weeks at a fixed price, with a deposit up front. For example a payment integration, a backend audit, a critical bug or one AI feature.",
  },
  {
    step: "03",
    title: "Monthly retainer",
    body: "If the pilot goes well, I keep shipping for a fixed monthly fee: a set number of hours, a weekly update, and a clear scope in writing.",
  },
];

export const pilot = {
  name: "Paid pilot",
  price: "$600 – $1,000",
  cadence: "fixed price · 1 to 2 weeks",
  body: "The low-risk way to see how I work before committing to a retainer.",
};

export const packages = [
  {
    name: "Maintenance Partner",
    price: "$800",
    cadence: "per month · 20 hours",
    includes: [
      "Bug fixes and small improvements",
      "Dependency and API upkeep",
      "Deploy and uptime checks",
      "Short monthly report",
    ],
    highlight: false,
  },
  {
    name: "Product Development Partner",
    price: "$1,600",
    cadence: "per month · 40 hours",
    includes: [
      "New backend features and integrations",
      "AI features in your product",
      "Performance work",
      "Weekly update",
    ],
    highlight: true,
  },
  {
    name: "Dedicated Engineering Partner",
    price: "$3,200",
    cadence: "per month · 80 hours",
    includes: [
      "Full-stack features",
      "Architecture decisions and infrastructure",
      "Joins your sprint planning",
      "For teams already working with me",
    ],
    highlight: false,
  },
];

/** Small print shown under the packages. */
export const pricingNotes = [
  "Prices in USD, paid monthly in advance. Extra hours are billed at the package's hourly rate, never as open-ended work.",
  "Based in Nigeria? Local projects are quoted in naira.",
];

export const agencies = {
  title: "White-label backend for agencies",
  body: "When projects stack up, I take on backend and full-stack work under your brand: your process, your repos, your client. You get senior backend capacity without a new hire.",
  points: [
    "Works inside your team's tools and code review",
    "Confidential by default, no contact with your client unless you want it",
    "Happy to start with one small paid task",
  ],
};

export const availability = {
  timezone: "Lagos, Nigeria · UTC+1",
  overlap:
    "Calls from 3 to 5 PM Lagos time, which is 9 to 11 AM in New York and 2 to 4 PM in London in winter.",
};

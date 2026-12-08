/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — every string on the site lives in this file.
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Search this file for "FILL" — those are the values only you can supply:
 *    1. social.email / social.linkedin / social.github
 *    2. experience.entries   (company, role, dates, responsibilities, milestones)
 *    3. projects[].href      (case-study links; leave null for "coming soon")
 *    4. public/resume.pdf    (replace the placeholder file)
 *
 *  Project problem statements / engineering decisions are DRAFT copy written
 *  from the one-line briefs. Edit them so they describe what you really built.
 *  No metrics, user counts or business outcomes are claimed anywhere.
 */

/* ───────────────────────────── Types ───────────────────────────── */

export interface NavLink {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface HeroLabel {
  text: string;
  position: [number, number, number];
}

export interface TechNode {
  id: string;
  name: string;
  description: string;
}

export interface TechCategory {
  id: string;
  label: string;
  nodes: TechNode[];
}

export interface DiagramNode {
  id: string;
  label: string;
  /** centre, in a 480 × 170 viewBox */
  x: number;
  y: number;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  problem: string;
  decisions: string[];
  tech: string[];
  diagram: { nodes: DiagramNode[]; edges: [string, string][] };
  /** Case-study URL. `null` renders a "coming soon" state. */
  href: string | null;
}

export interface TimelineEntry {
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  milestones: string[];
}

export type PhilosophyId = "performance" | "reliability" | "scalability" | "simplicity";

export interface PhilosophyCard {
  id: PhilosophyId;
  tag: string;
  title: string;
  description: string;
}

export interface BeyondItem {
  title: string;
  text: string;
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
}

export interface Content {
  site: {
    name: string;
    wordmark: string;
    role: string;
    experienceYears: string;
    tagline: string;
    title: string;
    description: string;
    keywords: string[];
    locale: string;
  };
  nav: {
    links: NavLink[];
    status: string;
    skip: string;
    openMenu: string;
    closeMenu: string;
    mobileLabel: string;
    primaryLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: [string, string];
    subheadline: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    scrollLabel: string;
    sceneLabel: string;
    labels: HeroLabel[];
    trace: {
      title: string;
      sequence: string[];
      disclaimer: string;
      hint: string;
    };
  };
  about: SectionIntro & {
    body: string[];
    facts: { label: string; value: string }[];
    sculptureLabel: string;
  };
  tech: SectionIntro & {
    intro: string;
    hint: string;
    allLabel: string;
    categoryLabel: string;
    sceneLabel: string;
    categories: TechCategory[];
    links: [string, string][];
  };
  projects: SectionIntro & {
    items: Project[];
    problemLabel: string;
    decisionsLabel: string;
    stackLabel: string;
    caption: string;
    cta: string;
    comingSoon: string;
  };
  philosophy: SectionIntro & { cards: PhilosophyCard[] };
  experience: SectionIntro & {
    intro: string;
    responsibilitiesLabel: string;
    milestonesLabel: string;
    entries: TimelineEntry[];
  };
  beyond: SectionIntro & { intro: string; items: BeyondItem[] };
  contact: SectionIntro & {
    subheadline: string;
    connectLabel: string;
    connectSubject: string;
    connectBody: string;
    linkedinLabel: string;
    githubLabel: string;
    emailLabel: string;
  };
  social: {
    email: string; // FILL
    linkedin: string; // FILL
    github: string; // FILL
    resume: string;
  };
  footer: { note: string; backToTop: string };
  notFound: { code: string; title: string; text: string; cta: string };
}

/* ───────────────────────────── Content ───────────────────────────── */

export const content: Content = {
  site: {
    name: "Varun Tewani",
    wordmark: "VARUN TEWANI",
    role: "Java Backend Engineer",
    experienceYears: "6.5 years",
    tagline: "Engineering the future. One system at a time.",
    title: "Varun Tewani — Java Backend Engineer",
    description:
      "Varun Tewani is a Java Backend Engineer with 6.5 years of experience building scalable, resilient and intelligent backend systems with Java, Spring Boot, microservices and distributed architectures.",
    keywords: [
      "Varun Tewani",
      "Java Backend Engineer",
      "Spring Boot",
      "Microservices",
      "Distributed Systems",
      "Kafka",
      "AWS",
      "Spring AI",
    ],
    locale: "en_US",
  },

  nav: {
    links: [
      { label: "About", href: "#about" },
      { label: "Technologies", href: "#technologies" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    status: "Open to senior backend roles.",
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileLabel: "Mobile navigation",
    primaryLabel: "Primary",
  },

  hero: {
    eyebrow: "Java Backend Engineer · 6.5 years",
    headline: ["Engineering the Future.", "One System at a Time."],
    subheadline:
      "Hi, I'm Varun Tewani — Java Backend Engineer building scalable, resilient and intelligent backend systems.",
    primaryCta: { label: "Explore My Work", href: "#projects" },
    secondaryCta: { label: "Download Resume", href: "/resume.pdf" },
    scrollLabel: "Scroll",
    sceneLabel:
      "Interactive 3D visualisation of a digital core: a wireframe shell, orbiting rings and a glowing centre.",
    labels: [
      { text: "JAVA", position: [-2.5, 1.2, 1.4] },
      { text: "SPRING BOOT", position: [2.6, 1.6, -0.8] },
      { text: "MICROSERVICES", position: [-2.7, -1.1, -1.2] },
      { text: "KAFKA", position: [2.3, -1.3, 1.6] },
      { text: "AWS", position: [0.2, 2.6, 1.2] },
    ],
    trace: {
      title: "Simulated request trace",
      sequence: ["REQ", "gateway", "service", "response"],
      disclaimer: "Illustrative simulation — not live data.",
      hint: "Hover the core",
    },
  },

  about: {
    eyebrow: "01 / About",
    title: "More Than Just Writing Code.",
    body: [
      "I am a backend engineer passionate about designing systems that solve real-world problems. With 6.5 years of experience, I work across Java, Spring Boot, microservices and distributed backend architectures.",
      "I enjoy understanding how systems work internally, optimizing performance and building reliable services that can scale.",
    ],
    facts: [
      { label: "Role", value: "Java Backend Engineer" },
      { label: "Experience", value: "6.5 years" },
      { label: "Focus", value: "Java · Spring Boot · Microservices" },
    ],
    sculptureLabel: "Abstract 3D data sculpture. Drag or move your cursor to rotate it.",
  },

  tech: {
    eyebrow: "02 / Technical Universe",
    title: "An Ecosystem, Not a Checklist.",
    intro: "The technologies I work with, wired the way they connect in real systems.",
    hint: "Hover a node to light its connections. Click it for a one-line note.",
    allLabel: "All",
    categoryLabel: "Technology categories",
    sceneLabel:
      "Interactive 3D graph of technologies grouped by category. Every node is also reachable by keyboard.",
    categories: [
      {
        id: "backend",
        label: "Backend",
        nodes: [
          { id: "java", name: "Java", description: "The JVM language behind my day-to-day backend work." },
          { id: "spring-boot", name: "Spring Boot", description: "Opinionated Spring setup for production-grade services." },
          { id: "hibernate", name: "Hibernate", description: "ORM that maps Java objects to relational tables." },
          { id: "jpa", name: "JPA", description: "The Jakarta standard API for object-relational persistence." },
          { id: "rest", name: "REST APIs", description: "Resource-oriented HTTP interfaces between services and clients." },
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        nodes: [
          { id: "microservices", name: "Microservices", description: "Independently deployable services organised around business capabilities." },
          { id: "distributed", name: "Distributed Systems", description: "Designing for partial failure, latency and consistency trade-offs." },
          { id: "patterns", name: "Design Patterns", description: "Reusable solutions that keep codebases understandable." },
        ],
      },
      {
        id: "messaging",
        label: "Messaging",
        nodes: [
          { id: "kafka", name: "Apache Kafka", description: "Distributed log for durable, high-throughput event streaming." },
          { id: "eda", name: "Event-Driven Architecture", description: "Services that communicate by publishing and reacting to events." },
        ],
      },
      {
        id: "database",
        label: "Database",
        nodes: [
          { id: "mysql", name: "MySQL", description: "Widely used open-source relational database." },
          { id: "oracle", name: "Oracle", description: "Enterprise relational database common in large organisations." },
          { id: "postgres", name: "PostgreSQL", description: "Feature-rich open-source relational database." },
          { id: "redis", name: "Redis", description: "In-memory store for caching and fast lookups." },
        ],
      },
      {
        id: "cloud",
        label: "Cloud & DevOps",
        nodes: [
          { id: "aws", name: "AWS", description: "Cloud platform for compute, storage and managed services." },
          { id: "docker", name: "Docker", description: "Packages services into portable containers." },
          { id: "k8s", name: "Kubernetes", description: "Orchestrates containers across a cluster." },
          { id: "jenkins", name: "Jenkins", description: "Automation server for build and delivery pipelines." },
          { id: "cicd", name: "CI/CD", description: "Automated build, test and release on every change." },
        ],
      },
      {
        id: "ai",
        label: "AI Engineering",
        nodes: [
          { id: "spring-ai", name: "Spring AI", description: "Spring's abstraction for integrating LLMs into Java applications." },
          { id: "llms", name: "LLMs", description: "Large language models used as components inside backend workflows." },
          { id: "rag", name: "RAG", description: "Grounding model answers in retrieved, relevant documents." },
          { id: "agents", name: "AI Agents", description: "LLM-driven programs that plan and call tools to finish tasks." },
          { id: "mcp", name: "MCP", description: "Model Context Protocol — a standard way to connect models to tools and data." },
        ],
      },
    ],
    links: [
      ["java", "spring-boot"],
      ["spring-boot", "hibernate"],
      ["hibernate", "jpa"],
      ["spring-boot", "rest"],
      ["spring-boot", "microservices"],
      ["microservices", "distributed"],
      ["microservices", "patterns"],
      ["microservices", "kafka"],
      ["kafka", "eda"],
      ["eda", "distributed"],
      ["jpa", "mysql"],
      ["jpa", "oracle"],
      ["jpa", "postgres"],
      ["spring-boot", "redis"],
      ["microservices", "docker"],
      ["docker", "k8s"],
      ["k8s", "aws"],
      ["jenkins", "cicd"],
      ["cicd", "docker"],
      ["spring-boot", "spring-ai"],
      ["spring-ai", "llms"],
      ["llms", "rag"],
      ["llms", "agents"],
      ["agents", "mcp"],
      ["rag", "postgres"],
    ],
  },

  projects: {
    eyebrow: "03 / Projects",
    title: "Engineering in Action.",
    problemLabel: "Problem",
    decisionsLabel: "Engineering decisions",
    stackLabel: "Technologies",
    caption: "Architecture overview — simplified.",
    cta: "View case study",
    comingSoon: "Case study · coming soon",
    items: [
      {
        id: "payops-ai",
        index: "01",
        title: "PayOps AI",
        tagline: "AI-powered financial operations intelligence platform.",
        problem:
          "Financial operations teams spend time moving between documents, spreadsheets and approval steps. The goal is to cut manual handling while keeping people in control of every consequential decision.",
        decisions: [
          "Java services own workflow state; the model suggests, it never commits.",
          "Document processing runs asynchronously so slow model calls never block the API.",
          "Every AI-assisted step is recorded so it can be reviewed and explained.",
        ],
        tech: ["Java", "Spring Boot", "Spring AI", "LLMs", "Workflow automation", "Document processing"],
        diagram: {
          nodes: [
            { id: "docs", label: "Documents", x: 60, y: 40 },
            { id: "ingest", label: "Ingestion API", x: 180, y: 40 },
            { id: "wf", label: "Workflow Engine", x: 300, y: 40 },
            { id: "ai", label: "AI Service", x: 420, y: 40 },
            { id: "review", label: "Review Queue", x: 180, y: 125 },
            { id: "db", label: "Database", x: 300, y: 125 },
            { id: "llm", label: "LLM Provider", x: 420, y: 125 },
          ],
          edges: [
            ["docs", "ingest"],
            ["ingest", "wf"],
            ["wf", "ai"],
            ["ai", "llm"],
            ["wf", "db"],
            ["wf", "review"],
          ],
        },
        href: null, // FILL or leave null for "coming soon"
      },
      {
        id: "travel-analytics",
        index: "02",
        title: "Travel Analytics Dashboard",
        tagline: "Executive travel intelligence with automated data ingestion.",
        problem:
          "Travel data is scattered across systems, which makes spend and KPI questions slow to answer. The goal is one trusted view that updates itself.",
        decisions: [
          "Ingestion is automated end to end so the dashboard never depends on manual uploads.",
          "KPIs are defined once in the data layer, not re-implemented in each chart.",
          "Business intelligence is self-serve, so answers don't wait on an engineer.",
        ],
        tech: ["Azure SQL", "n8n", "Metabase", "KPI analysis", "Business intelligence"],
        diagram: {
          nodes: [
            { id: "src", label: "Travel Data", x: 60, y: 40 },
            { id: "n8n", label: "n8n Pipelines", x: 180, y: 40 },
            { id: "sql", label: "Azure SQL", x: 300, y: 40 },
            { id: "mb", label: "Metabase", x: 420, y: 40 },
            { id: "kpi", label: "KPI Models", x: 300, y: 125 },
          ],
          edges: [
            ["src", "n8n"],
            ["n8n", "sql"],
            ["sql", "mb"],
            ["sql", "kpi"],
            ["kpi", "mb"],
          ],
        },
        href: null,
      },
      {
        id: "spring-hibernate",
        index: "03",
        title: "Spring & Hibernate Internals",
        tagline: "An educational engineering series on what the frameworks really do.",
        problem:
          "Spring and Hibernate hide a lot of behaviour behind annotations, and the surprises show up in production. This series explains the mechanics underneath.",
        decisions: [
          "Each topic starts from a concrete failure mode, then explains the mechanism behind it.",
          "Topics: transaction management, persistence context, dirty checking, lazy loading and N+1 queries.",
          "Explanations stay framework-accurate and small enough to reproduce locally.",
        ],
        tech: ["Spring", "Hibernate", "JPA", "Transactions", "Technical writing"],
        diagram: {
          nodes: [
            { id: "svc", label: "Service Layer", x: 60, y: 40 },
            { id: "tx", label: "Tx Manager", x: 180, y: 40 },
            { id: "pc", label: "Persistence Ctx", x: 300, y: 40 },
            { id: "db", label: "Database", x: 420, y: 40 },
            { id: "dirty", label: "Dirty Checking", x: 300, y: 125 },
            { id: "lazy", label: "Lazy Loading", x: 420, y: 125 },
            { id: "n1", label: "N+1 Queries", x: 180, y: 125 },
          ],
          edges: [
            ["svc", "tx"],
            ["tx", "pc"],
            ["pc", "db"],
            ["pc", "dirty"],
            ["pc", "lazy"],
            ["lazy", "n1"],
          ],
        },
        href: null,
      },
      {
        id: "zconnect",
        index: "04",
        title: "ZConnect",
        tagline: "Event and professional networking platform concept.",
        problem:
          "Meeting the right people at events is mostly left to chance. This concept explores how product thinking and a scalable backend could change that.",
        decisions: [
          "Separate services for events and profiles so each can scale on its own.",
          "A message broker decouples event activity from notifications.",
          "Designed as a platform from day one: clear service boundaries, one gateway.",
        ],
        tech: ["Java", "Spring Boot", "Microservices", "Messaging", "Product thinking"],
        diagram: {
          nodes: [
            { id: "client", label: "Client Apps", x: 60, y: 40 },
            { id: "gw", label: "API Gateway", x: 180, y: 40 },
            { id: "events", label: "Event Service", x: 300, y: 40 },
            { id: "db", label: "Data Store", x: 420, y: 40 },
            { id: "profiles", label: "Profile Service", x: 180, y: 125 },
            { id: "broker", label: "Message Broker", x: 300, y: 125 },
            { id: "notify", label: "Notifications", x: 420, y: 125 },
          ],
          edges: [
            ["client", "gw"],
            ["gw", "events"],
            ["gw", "profiles"],
            ["events", "db"],
            ["events", "broker"],
            ["broker", "notify"],
          ],
        },
        href: null,
      },
    ],
  },

  philosophy: {
    eyebrow: "04 / Philosophy",
    title: "Great Engineering Happens Beneath the Surface.",
    cards: [
      { id: "performance", tag: "01", title: "Performance", description: "Building efficient and optimized backend services." },
      { id: "reliability", tag: "02", title: "Reliability", description: "Designing fault-tolerant systems." },
      { id: "scalability", tag: "03", title: "Scalability", description: "Thinking beyond the happy path." },
      { id: "simplicity", tag: "04", title: "Simplicity", description: "Solving complex problems with clean architecture." },
    ],
  },

  experience: {
    eyebrow: "05 / Experience",
    title: "The Path So Far.",
    intro: "Roles, responsibilities and milestones.",
    responsibilitiesLabel: "Responsibilities",
    milestonesLabel: "Milestones",
    // FILL — replace every placeholder below with your real history.
    entries: [
      {
        company: "[FILL — Company name]",
        role: "[FILL — Role title]",
        period: "[FILL — Start] — Present",
        responsibilities: ["[FILL — Key responsibility]", "[FILL — Key responsibility]"],
        milestones: ["[FILL — Engineering milestone]"],
      },
      {
        company: "[FILL — Company name]",
        role: "[FILL — Role title]",
        period: "[FILL — Start] — [FILL — End]",
        responsibilities: ["[FILL — Key responsibility]", "[FILL — Key responsibility]"],
        milestones: ["[FILL — Engineering milestone]"],
      },
      {
        company: "[FILL — Company name]",
        role: "[FILL — Role title]",
        period: "[FILL — Start] — [FILL — End]",
        responsibilities: ["[FILL — Key responsibility]"],
        milestones: ["[FILL — Engineering milestone]"],
      },
    ],
  },

  beyond: {
    eyebrow: "06 / Beyond the Code",
    title: "Outside the IDE.",
    intro: "The curiosity that shows up in my work starts somewhere else too.",
    items: [
      { title: "Exploring new technologies", text: "I like to open things up and see how they work before I rely on them." },
      { title: "Building side projects", text: "Small experiments are where ideas get tested for real." },
      { title: "Learning applied AI", text: "Less hype, more practice: where do models genuinely help a backend system?" },
      { title: "Coffee & city exploration", text: "A good coffee and an unfamiliar neighbourhood reset my head." },
      { title: "Continuous learning", text: "Reading, tinkering and experimenting — most weeks, something new." },
    ],
  },

  contact: {
    eyebrow: "07 / Contact",
    title: "Have an Interesting Problem to Solve?",
    subheadline: "Let's turn ambitious ideas into reliable engineering.",
    connectLabel: "Let's Connect",
    connectSubject: "Let's connect",
    connectBody: "Hi Varun,\n\n",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    emailLabel: "Email Me",
  },

  social: {
    email: "varun@example.com", // FILL
    linkedin: "https://www.linkedin.com/in/your-handle", // FILL
    github: "https://github.com/your-handle", // FILL
    resume: "/resume.pdf",
  },

  footer: {
    note: "Designed and engineered by Varun Tewani.",
    backToTop: "Back to top",
  },

  notFound: {
    code: "404",
    title: "This node doesn't exist.",
    text: "The route you followed isn't connected to anything in this system.",
    cta: "Return to the core",
  },
};

/* ───────────────────────────── Helpers ───────────────────────────── */

export const allTechNodes = content.tech.categories.flatMap((category) =>
  category.nodes.map((node) => ({ ...node, categoryId: category.id, categoryLabel: category.label })),
);

export const isPlaceholder = (value: string) =>
  /example\.com|your-handle|\[FILL/i.test(value);

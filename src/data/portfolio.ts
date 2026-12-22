export interface Profile {
  readonly name: string;
  readonly initials: string;
  readonly role: string;
  readonly stackLine: string;
  readonly location: string;
  readonly workLocation: string;
  readonly email: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly linkedin: string;
  readonly github: string;
  readonly headline: string;
  readonly summary: string;
  readonly availability: string;
  readonly resumePdfHref: string | null;
}

export interface ImpactMetric {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface ProjectItem {
  readonly id: "docuvibes" | "clearport" | "fluentia";
  readonly name: string;
  readonly role: string;
  readonly category: string;
  readonly statusLabel: string;
  readonly liveUrl: string | null;
  readonly summary: string;
  readonly challenge: string;
  readonly architecture: string;
  readonly outcomes: readonly string[];
  readonly stack: readonly string[];
}

export interface CapabilityPillar {
  readonly id: "backend" | "cloud" | "ai" | "databases" | "frontend";
  readonly title: string;
  readonly summary: string;
  readonly items: readonly string[];
}

export interface ExperienceItem {
  readonly company: string;
  readonly domain: string;
  readonly role: string;
  readonly period: string;
  readonly location: string;
  readonly isCurrent: boolean;
  readonly summary: string;
  readonly bullets: readonly string[];
  readonly stack: readonly string[];
}

export interface EducationItem {
  readonly degree: string;
  readonly institution: string;
  readonly location: string;
  readonly period: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const profile: Profile = {
  name: "Bhupendra Kanyal",
  initials: "BK",
  role: "Senior Full Stack Developer",
  stackLine: "Node.js, TypeScript, React, Azure, AI/OCR",
  location: "Dehradun, India",
  workLocation: "Chandigarh, India",
  email: "kanyalgbhupendra@gmail.com",
  phoneDisplay: "+91 98708 44474",
  phoneHref: "tel:+919870844474",
  linkedin: "https://www.linkedin.com/in/bhupendra-kanyal-334738231/",
  github: "https://github.com/BhupendraKanyal",
  headline: "Backend systems, AI OCR pipelines, and MCP tools built for production.",
  summary:
    "Senior Full Stack Developer with 4+ years designing and shipping production, backend-heavy web systems across 3 organizations, mentoring and leading 4 junior developers. Owner and builder of DocuVibes, a multi-tenant AI OCR document platform serving 4 client organizations, and creator of ClearPort, built from scratch and deployed for a logistics client. Experienced in REST APIs, webhook and event-driven integrations, Microsoft Graph OAuth, Azure Storage, Docker, and MCP on a core stack of Node.js/Express, TypeScript, React, PostgreSQL, and MySQL.",
  availability:
    "Open to senior full-stack, backend architecture, and AI automation engineering roles.",
  // Replace null with "/resume/Bhupendra_Kanyal_Resume.pdf" once you drop a static PDF into public/resume/
  resumePdfHref: null,
};

export const navItems: readonly NavItem[] = [
  { label: "Projects", href: "#projects" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const impactMetrics: readonly ImpactMetric[] = [
  {
    value: "4+ Years",
    label: "Production Engineering",
    detail: "Backend-heavy web systems shipped across 3 employers",
  },
  {
    value: "4 Junior Devs",
    label: "Team Leadership",
    detail: "Led and mentored alongside a 30% lift in feature velocity",
  },
  {
    value: "20+ Microservices",
    label: "Node.js REST APIs",
    detail: "Third-party logistics APIs cutting partner onboarding by 40%",
  },
  {
    value: "-45% Manual Ops",
    label: "Real-Time DMS",
    detail: "5+ document workflows from upload through audit trail",
  },
  {
    value: "-35% Query Time",
    label: "SQL Optimization",
    detail: "Index tuning and relational redesign on high-traffic tables",
  },
];

export const projects: readonly ProjectItem[] = [
  {
    id: "docuvibes",
    name: "DocuVibes",
    role: "Owner & Lead Developer",
    category: "Multi-Tenant AI OCR & MCP Platform",
    statusLabel: "Live with 4 client orgs",
    // Paste your live DocuVibes URL here to convert the status badge into an external link
    liveUrl: null,
    summary:
      "Multi-tenant document-processing platform built from scratch with AI OCR extraction, webhook event routing, Microsoft Graph OAuth, Azure Storage, and an MCP server for AI assistants.",
    challenge:
      "Organizations processing large volumes of invoices, contracts, and operational documents need strict tenant isolation over shared infrastructure while still letting automated workflows and AI assistants act on files safely.",
    architecture:
      "Registered Microsoft Azure apps with OAuth 2.0 to call Microsoft Graph APIs, isolated tenant data and file storage in Azure Storage over a shared processing pipeline, containerized the OCR worker service with Docker, and exposed document search, share, delete, and upload through a custom Model Context Protocol (MCP) server.",
    outcomes: [
      "Founded and built from scratch; currently serving 4 onboarded client organizations.",
      "Isolated multi-tenant data and webhook routing over a shared Dockerized AI OCR pipeline.",
      "Built an MCP server so AI assistants and custom GPTs can search, share, upload, and delete documents.",
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "React",
      "Microsoft Azure",
      "Microsoft Graph API",
      "Docker",
      "MCP",
      "AI OCR",
      "Multi-Tenant",
    ],
  },
  {
    id: "clearport",
    name: "ClearPort",
    role: "Creator",
    category: "Container Logistics & Document Automation",
    statusLabel: "Live with 1 logistics client",
    // Paste your live ClearPort URL here to convert the status badge into an external link
    liveUrl: null,
    summary:
      "Container logistics platform built from scratch using AI OCR to automate data extraction across 5+ document workflows with real-time webhooks, inspection tracking, and third-party APIs.",
    challenge:
      "Container operations depend on accurate turnaround across bills of lading, customs records, inspection certificates, and gate documentation. Manual entry slows clearance and introduces handoff errors.",
    architecture:
      "Built end-to-end with React, TypeScript, Node.js, and PostgreSQL, pairing automated AI OCR extraction pipelines with real-time webhook listeners, REST APIs, container inspection tracking, and third-party logistics integrations.",
    outcomes: [
      "Built from scratch and deployed into production for a live logistics client.",
      "Automated document extraction across 5+ container logistics workflows.",
      "Deployed live with 1 client and now actively maintained by the engineering team.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AI OCR",
      "REST APIs",
      "Webhooks",
    ],
  },
  {
    id: "fluentia",
    name: "Fluentia",
    role: "Contributor",
    category: "AI Document Workflow Orchestration",
    statusLabel: "Live AI workflow platform",
    // Paste your live Fluentia URL here to convert the status badge into an external link
    liveUrl: null,
    summary:
      "AI-powered document workflow platform combining OCR-based data extraction, webhook ingestion, status tracking, and multi-step workflow orchestration.",
    challenge:
      "Event-driven document pipelines must track every state transition reliably from inbound webhook ingestion through OCR parsing and downstream routing without losing visibility when payloads fail.",
    architecture:
      "Contributed across the React, TypeScript, and Node.js codebase on OCR extraction hooks, webhook ingestion handlers, live status tracking views, and workflow orchestration logic.",
    outcomes: [
      "Shipped production workflow features across extraction, status tracking, and orchestration.",
      "Resolved critical production bugs affecting webhook ingestion and document processing reliability.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "AI OCR",
      "Webhooks",
      "Workflow Orchestration",
    ],
  },
];

export const capabilityPillars: readonly CapabilityPillar[] = [
  {
    id: "backend",
    title: "Backend & Architecture",
    summary:
      "REST microservices, event-driven webhook pipelines, OAuth 2.0 security, and multi-tenant SaaS systems.",
    items: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "RESTful APIs",
      "Webhooks",
      "Microservices Architecture",
      "OAuth 2.0",
      "Multi-Tenant SaaS",
      "REST API Design",
      "Event-Driven Integration",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    summary:
      "Azure enterprise app identity, Microsoft Graph integrations, cloud file storage, and containerized services.",
    items: [
      "Microsoft Azure (App Registrations, Azure Storage)",
      "Microsoft Graph API",
      "Docker",
      "Containerization",
      "CI/CD Integration",
    ],
  },
  {
    id: "ai",
    title: "AI, OCR & MCP",
    summary:
      "Model Context Protocol servers, document OCR automation, and agentic tool interfaces for Custom GPTs.",
    items: [
      "MCP (Model Context Protocol)",
      "Agentic AI",
      "AI OCR",
      "Tesseract OCR",
      "Custom GPTs",
      "Prompt Engineering",
    ],
  },
  {
    id: "databases",
    title: "Databases & Performance",
    summary:
      "Relational schema design, composite index tuning, caching layers, and full-text search stores.",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "SQL Indexing & Query Optimization",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Delivery",
    summary:
      "Component-driven SPAs in React and Angular, legacy MVC web services, code reviews, and team velocity.",
    items: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Angular (v14+)",
      "jQuery",
      "ASP.NET MVC",
      "Component-Based Architecture",
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Agile/Scrum",
      "Code Reviews",
      "Performance Optimization",
    ],
  },
];

export const experiences: readonly ExperienceItem[] = [
  {
    company: "NLD India Software Pvt. Ltd.",
    domain: "Logistics SaaS",
    role: "Senior Full Stack Developer",
    period: "Jun 2024 - Present",
    location: "Chandigarh, India",
    isCurrent: true,
    summary:
      "Leading a team of 4 junior developers while architecting Node.js microservices, Angular SPA modules, real-time document workflows, and SQL performance tuning.",
    bullets: [
      "Lead and mentor a team of 4 junior developers, guiding their delivery and technical growth alongside own feature work.",
      "Led frontend architecture for 10+ Angular/TypeScript SPA modules on an enterprise logistics platform, establishing component-based patterns that raised team feature velocity by 30%.",
      "Designed and shipped 20+ Node.js/Express REST API microservices connecting business logic, database clusters, and third-party logistics APIs, cutting partner onboarding time by 40%.",
      "Built a real-time Document Management System spanning 5+ workflows (upload, metadata extraction, routing, storage, audit trail), reducing manual operation handling by 45%.",
      "Optimized SQL schemas and queries through index tuning and relational redesign, improving response times on high-traffic production queries by 35%.",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Angular (v14+)",
      "PostgreSQL",
      "MySQL",
      "Microservices",
      "AI OCR",
      "Azure",
      "Docker",
    ],
  },
  {
    company: "Rezolve.ai",
    domain: "AI / SaaS Platform",
    role: "Full Stack Developer",
    period: "May 2022 - Jun 2024",
    location: "Dehradun, India",
    isCurrent: false,
    summary:
      "Owned end-to-end delivery of core SaaS modules across React, TypeScript, Node.js, Express, and SQL, focusing on reusable UI architecture and runtime performance.",
    bullets: [
      "Delivered 10+ production React/TypeScript modules using reusable UI component patterns, shortening feature rollout cycles by 25%.",
      "Integrated React frontends with 20+ Node.js/Express REST endpoints, implementing error handling and security across client, backend, and database layers.",
      "Owned full-stack delivery of core SaaS features across React, Node.js, and SQL, from API design to database schema changes.",
      "Diagnosed and fixed performance bottlenecks across DOM rendering, API calls, and SQL queries, delivering a 30% boost on core user workflows.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "SQL",
      "REST APIs",
      "Performance Optimization",
    ],
  },
  {
    company: "Arohar Technologies Pvt. Ltd.",
    domain: "Web Services & Product Engineering",
    role: "Full Stack Intern",
    period: "Oct 2021 - Mar 2022",
    location: "Dehradun, India",
    isCurrent: false,
    summary:
      "Built full-stack web services, reusable UI modules, and REST API database integrations supporting core product features.",
    bullets: [
      "Developed web services and interactive UIs using ASP.NET MVC, JavaScript, jQuery, and Node.js.",
      "Built 5+ reusable UI components and integrated them with backend REST APIs and database services to support core product functionality.",
    ],
    stack: ["ASP.NET MVC", "JavaScript", "jQuery", "Node.js", "REST APIs", "SQL"],
  },
];

export const education: readonly EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Graphic Era University",
    location: "Dehradun",
    period: "2021 - 2023",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Himalayan Institute of Technology",
    location: "Dehradun",
    period: "2018 - 2021",
  },
];

export function resolveResumeHref(resumePdfHref: string | null): {
  href: string;
  isExternal: boolean;
} {
  const trimmed = resumePdfHref?.trim() ?? "";
  if (trimmed.length > 0 && trimmed !== "#") {
    return { href: trimmed, isExternal: true };
  }
  return { href: "/resume", isExternal: false };
}

export function resolveProjectLink(
  project: Pick<ProjectItem, "liveUrl" | "statusLabel">,
):
  | { kind: "link"; href: string; label: string }
  | { kind: "badge"; label: string } {
  const trimmed = project.liveUrl?.trim() ?? "";
  if (trimmed.length > 0 && trimmed !== "#") {
    return {
      kind: "link",
      href: trimmed,
      label: "Open live platform",
    };
  }
  return {
    kind: "badge",
    label: project.statusLabel,
  };
}

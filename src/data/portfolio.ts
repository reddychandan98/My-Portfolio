export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  vercel: string;
  email: string;
  phone: string;
  location: string;
}

export interface AboutPillar {
  icon: "layers" | "sparkles" | "database" | "shield";
  title: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon:
    | "sparkles"
    | "code"
    | "layout"
    | "server"
    | "database"
    | "plug"
    | "shield"
    | "wrench";
  accent: "emerald" | "cyan";
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  period: string;
  type: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ArchitectureGroup {
  title: string;
  icon: "layers" | "shield" | "database" | "sparkles" | "plug" | "workflow";
  points: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  liveUrl: string;
  liveLabel: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  architecture: ArchitectureGroup[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  gpa: string;
  highlight: string;
}

export const SITE_CONFIG = {
  name: "Peddireddy Chandan Reddy",
  shortName: "Chandan Reddy",
  monogram: "CR",
  role: "Associate Software Developer",
  tagline: "3+ Years · Full-Stack & AI-Enabled Systems",
  availability: "Open to Full-Stack & AI-Enabled Dev Roles",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Peddireddy_Chandan_Reddy_Resume.pdf",
  avatar: "/profile.jpg",
  copyrightYear: 2026,
  siteUrl: "https://chandanreddy.dev",
  metaDescription:
    "Developer portfolio of Peddireddy Chandan Reddy — Associate Software Developer with 3 years of experience building scalable, AI-enabled full-stack web applications using C#, .NET, React.js, Next.js, TypeScript, SQL, and PostgreSQL.",
};

export const SOCIAL_LINKS: SocialLinks = {
  github: "https://github.com/reddychandan98",
  linkedin: "https://www.linkedin.com/in/chandan-reddy-peddireddy",
  vercel: "https://vercel.com/reddychandan03-7612s-projects",
  email: "pchandanrr@gmail.com",
  phone: "9398382323",
  location: "Hyderabad, India",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const MARQUEE_STACK = [
  "C#",
  ".NET",
  "Next.js",
  "React.js",
  "TypeScript",
  "PostgreSQL",
  "PostGIS",
  "Drizzle ORM",
  "Claude API",
  "RAG & Vector Search",
  "Tool Calling",
  "Passkey MFA",
  "RBAC & OWASP",
  "Graphile Worker",
  "RazorpayX",
  "Tailwind CSS",
  "Playwright",
  "Vitest",
];

export const IMPACT_STATS = [
  { value: 3, suffix: "+", label: "Years Building Systems", detail: "Full-stack web & SaaS" },
  { value: 2, suffix: "", label: "Production Platforms", detail: "Freight & Recruitment" },
  { value: 8, suffix: "+", label: "Core Tech Domains", detail: "AI, APIs, DB & Security" },
  { value: 10, suffix: "+", label: "Key Integrations", detail: "Payments, AI & Cloud" },
];

export const HERO_DATA = {
  headlinePrefix: "Hi, I'm",
  headlineName: "Peddireddy Chandan Reddy",
  subheadline:
    "Associate Software Developer building scalable, AI-enabled web applications with C#, .NET, Next.js, React, and PostgreSQL.",
  availability: SITE_CONFIG.availability,
  primaryCta: { label: "View Projects", href: "#projects" },
  secondaryCta: { label: "Get in Touch", href: "#contact" },
  snapshot: [
    { label: "Experience", value: "3 Years", detail: "Production SaaS & APIs" },
    { label: "Core Stack", value: ".NET · Next.js", detail: "TypeScript & PostgreSQL" },
    { label: "AI Engineering", value: "RAG & Agents", detail: "Claude · Tool Calling" },
    { label: "Security", value: "OWASP Top 10", detail: "RBAC · OTP · Passkey MFA" },
  ],
};

export const ABOUT_DATA = {
  eyebrow: "About Me",
  title: "Engineering reliable, AI-enabled software from database to UI",
  paragraphs: [
    "I'm an Associate Software Developer with 3 years of hands-on experience designing, building, and maintaining scalable web applications using C#, .NET, React.js, Next.js, TypeScript, SQL, and PostgreSQL. My work spans multi-tenant freight logistics and recruitment SaaS platforms where reliability, clean architecture, and data integrity matter every day.",
    "Beyond core full-stack delivery, I focus on practical LLM integration and Retrieval-Augmented Generation (RAG), building tool-calling workflows and AI-assisted code review pipelines with Claude. I pair fast iteration with strong application security fundamentals — RBAC, OTP authentication, passkey MFA, input validation, and OWASP Top 10 safeguards — alongside thorough debugging and SQL query optimization.",
  ],
  pillars: [
    {
      icon: "layers",
      title: "Full-Stack Architecture",
      description:
        "Modular Next.js, React, TypeScript, C#, and .NET systems with clean domain workflows and reusable UI primitives.",
    },
    {
      icon: "sparkles",
      title: "Generative & Agentic AI",
      description:
        "LLM API integration, prompt engineering, RAG pipelines, vector search, Claude tool calling, and AI-assisted reviews.",
    },
    {
      icon: "database",
      title: "Database Design & Performance",
      description:
        "PostgreSQL, PostGIS, SQL Server, and Drizzle ORM schemas built for transactional safety, auditability, and fast queries.",
    },
    {
      icon: "shield",
      title: "Security & Code Quality",
      description:
        "AuthN/AuthZ, RBAC, JWT, HTTP-only cookies, OTP, passkey MFA, Zod validation, debugging, and OWASP Top 10 hardening.",
    },
  ] satisfies AboutPillar[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    title: "Generative & Agentic AI",
    icon: "sparkles",
    accent: "emerald",
    items: [
      "LLM API Integration",
      "Prompt Engineering",
      "RAG",
      "Embeddings",
      "Vector Search",
      "AI Agents",
      "Tool Calling",
      "Claude Integration",
      "AI-Assisted Code Review",
    ],
  },
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    accent: "cyan",
    items: ["C#", "JavaScript", "TypeScript", "SQL", "C", "Python (Basic)"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    accent: "emerald",
    items: [
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Responsive Web Design",
      "Zod Validation",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    accent: "cyan",
    items: [
      ".NET",
      "ADO.NET",
      "LINQ",
      "Node.js",
      "Next.js Route Handlers",
      "OOP",
      "Graphile Worker",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    accent: "emerald",
    items: [
      "PostgreSQL",
      "SQL Server",
      "PostGIS",
      "Drizzle ORM",
      "Database Design",
      "Query Optimization",
    ],
  },
  {
    id: "apis",
    title: "APIs & Integrations",
    icon: "plug",
    accent: "cyan",
    items: [
      "RESTful APIs",
      "Axios",
      "Razorpay",
      "RazorpayX",
      "Twilio",
      "Microsoft Entra/Graph",
      "Web Push",
    ],
  },
  {
    id: "security",
    title: "Security",
    icon: "shield",
    accent: "emerald",
    items: [
      "AuthN/AuthZ",
      "RBAC",
      "JWT",
      "OTP",
      "Passkey MFA",
      "Input Validation",
      "OWASP Top 10",
    ],
  },
  {
    id: "tools",
    title: "Tools & Testing",
    icon: "wrench",
    accent: "cyan",
    items: [
      "Git",
      "Visual Studio",
      "VS Code",
      "pgAdmin",
      "Postman",
      "pnpm",
      "TurboRepo",
      "Vitest",
      "Playwright",
    ],
  },
];

export const ENGINEERING_PRACTICES = [
  "Code Reviews",
  "Debugging",
  "Performance Optimization",
  "Transactional Design",
  "Tenant Isolation",
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Associate Software Developer",
    company: "iBlitzTree Solutions",
    companyUrl: "https://www.iblitztree.com",
    location: "Hyderabad",
    period: "Aug 2024 – Present",
    type: "Full-Time",
    current: true,
    summary:
      "Owning feature delivery across modular freight operations and recruitment platform products using C#, .NET, React.js, Next.js, SQL, and PostgreSQL.",
    highlights: [
      "Developed and maintained scalable applications using C#, .NET, React.js, SQL, and PostgreSQL across freight operations and recruitment platform modules, including organization management, public job search, user administration, and role workflows.",
      "Leveraged Claude for code-level integration, refactoring, debugging, and AI-assisted code reviews — enforcing input validation, authentication/authorization checks, and security best practices to accelerate reliable delivery.",
      "Designed and optimized application features, improved SQL queries, resolved production technical issues, and enhanced overall system performance and reliability.",
    ],
    stack: ["C#", ".NET", "React.js", "Next.js", "TypeScript", "SQL", "PostgreSQL", "Claude"],
  },
  {
    role: "Software Developer Intern",
    company: "iBlitzTree Solutions",
    companyUrl: "https://www.iblitztree.com",
    location: "Hyderabad",
    period: "Jul 2023 – Jul 2024",
    type: "Internship",
    summary:
      "Built foundational full-stack web workflows, responsive UI components, and REST API integrations in production client applications.",
    highlights: [
      "Assisted in developing and enhancing responsive React.js UI components, API integrations, form validation, and end-to-end web workflows using C#, .NET, JavaScript, HTML, CSS, and PostgreSQL.",
      "Collaborated on reusable frontend primitives and database-backed features, strengthening debugging, testing, and code quality practices.",
    ],
    stack: ["C#", ".NET", "React.js", "JavaScript", "HTML/CSS", "PostgreSQL"],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "mokaloads",
    title: "Enterprise Freight Marketplace & Trip Operations Platform",
    subtitle: "MokaLoads · Modular Logistics SaaS",
    liveUrl: "https://mokaloads-stage.iblitztree.com/",
    liveLabel: "mokaloads-stage.iblitztree.com",
    category: "Freight SaaS & FinTech",
    year: "2024 – Present",
    description:
      "A modular freight SaaS platform covering shipper loads, truck-owner marketplace operations, fleet assignments, trip milestones, delivery (LR/POD), payments, payouts, invoicing, and financial settlement.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "PostGIS",
      "Drizzle ORM",
    ],
    highlights: [
      "Role-based portals & REST APIs with Zod validation, OTP auth, passkey MFA, maker-checker controls, and tenant isolation.",
      "PostgreSQL + Drizzle ORM schemas with immutable ledger journals, invoicing, settlement, and analytics.",
      "Integrations with Razorpay, RazorpayX, Twilio, Microsoft Entra/Graph, Web Push, ClamAV, OSRM/Nominatim, and Graphile Worker.",
      "Claude & LLM API integration for tool calling and automated report summarization.",
    ],
    metrics: [
      { label: "Security", value: "Passkey MFA + OTP" },
      { label: "Ledger", value: "Immutable Journals" },
      { label: "AI Layer", value: "Tool Calling & Summaries" },
    ],
    architecture: [
      {
        title: "Platform Scope & Domain Workflows",
        icon: "workflow",
        points: [
          "End-to-end freight lifecycle covering shipper loads, truck-owner marketplace booking, fleet assignments, trip execution, LR/POD documents, invoicing, payouts, and settlement.",
          "Implemented domain state machines and transactional business logic for load publishing, truck capacity booking, trip milestones, payment obligations, and financial closure.",
        ],
      },
      {
        title: "Security, Auth & Governance",
        icon: "shield",
        points: [
          "Role-based Next.js portals and REST APIs backed by Zod validation, centralized authorization, and server-side sessions.",
          "Multi-factor onboarding and access with OTP authentication, passkey MFA, maker-checker approval controls, and strict tenant isolation.",
        ],
      },
      {
        title: "Database & Ledger Design",
        icon: "database",
        points: [
          "Designed normalized PostgreSQL, PostGIS, and Drizzle ORM schemas for organizations, fleets, loads, assignments, trips, documents, and notifications.",
          "Engineered immutable ledger journals and settlement tracking to guarantee auditable, double-entry-grade financial accuracy and analytics.",
        ],
      },
      {
        title: "External Integrations & Async Jobs",
        icon: "plug",
        points: [
          "Integrated Razorpay and RazorpayX for payments and payouts, Twilio for messaging, Microsoft Entra/Graph, Web Push, ClamAV document scanning, and OSRM/Nominatim geospatial routing.",
          "Built outbox-driven background job processing powered by Graphile Worker for resilient async notifications, webhooks, and financial workflows.",
        ],
      },
      {
        title: "AI & LLM Capabilities",
        icon: "sparkles",
        points: [
          "Integrated Claude and LLM APIs at code level for structured tool calling and operational report summarization.",
        ],
      },
    ],
  },
  {
    id: "jobsetu8",
    title: "JobSetu8 – Recruitment & Organization Management Platform",
    subtitle: "JobSetu8 · Talent & Admin Portal",
    liveUrl: "https://jobsetu-stage.iblitztree.com/",
    liveLabel: "jobsetu-stage.iblitztree.com",
    category: "Recruitment SaaS",
    year: "2024 – Present",
    description:
      "Public and administrator web platform for job discovery, organization management, subscription plans, and account onboarding with enterprise-grade RBAC and high-performance data grids.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Axios",
    ],
    highlights: [
      "Public job discovery portal paired with full admin workflows for organizations, subscriptions, and onboarding.",
      "JWT auth, secure HTTP-only admin cookies, protected routes, password/invitation flows, and permission-code RBAC.",
      "Reusable server-side data grids supporting search, filtering, sorting, pagination, and CRUD workflows.",
      "Built using Claude for code-level integration of UI components, route handlers, validation, and AI-assisted code review.",
    ],
    metrics: [
      { label: "Auth Model", value: "JWT + HTTP-only Cookies" },
      { label: "Access", value: "Permission-Code RBAC" },
      { label: "Data UX", value: "Server-Side Grids" },
    ],
    architecture: [
      {
        title: "Public & Admin Experience",
        icon: "layers",
        points: [
          "Dual-surface Next.js application serving public job discovery alongside dedicated administrator consoles for organizations, subscriptions, and account onboarding.",
          "Clean REST integration layer via Next.js route handlers and Axios covering job listings, lookups, subscription plans, payment transactions, terms acceptance, and admin operations.",
        ],
      },
      {
        title: "Authentication & Permission RBAC",
        icon: "shield",
        points: [
          "JWT authentication paired with secure HTTP-only administrator cookies and protected route enforcement.",
          "End-to-end password reset and invitation workflows governed by granular permission-code-based authorization.",
        ],
      },
      {
        title: "Administration & Reusable Grids",
        icon: "workflow",
        points: [
          "Account, user, group, and role management built around reusable, accessible data grids.",
          "Server-side search, multi-facet filtering, sorting, pagination, and optimistic create/edit/delete workflows.",
        ],
      },
      {
        title: "AI-Assisted Delivery & Quality",
        icon: "sparkles",
        points: [
          "Leveraged Claude for code-level integration across UI components, route handlers, and validation schemas.",
          "Applied AI-assisted code reviews to catch bugs early, verify authorization boundaries, and keep code maintainable.",
        ],
      },
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Lovely Professional University",
    location: "Jalandhar, Punjab",
    gpa: "6.9 / 10",
    highlight: "Core focus on software engineering, databases, algorithms, and full-stack development.",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College",
    location: "Hyderabad, Telangana",
    gpa: "8.5 / 10.0",
    highlight: "Mathematics, Physics, and Chemistry.",
  },
];

import Link from "next/link";
import { ArrowUpRight, Download, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { ContactForm } from "@/components/home/ContactForm";

const EMAIL = "abdelghanymosap@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/mosap-abdel-ghany";
const GITHUB = "https://github.com/Mosapmohamd";

const navItems = [
  { id: "case-studies", label: "Case studies" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

const caseStudies = [
  {
    n: "01",
    name: "Eliara",
    href: "/projects/eliara",
    text: "Multi-tenant Text-to-SQL analytics platform over a 3.9GB SAP Business One database (378 tables, 464 views), with isolated data, caches, and audit trails for two client companies.",
    metrics: [
      { v: "100%", l: "top-3 schema retrieval" },
      { v: "~67%", l: "fewer unsafe or malformed SQL runs" },
      { v: "2", l: "client companies, one platform" },
    ],
    tags: ["Claude API", "sqlglot", "FastAPI", "Docker"],
  },
  {
    n: "02",
    name: "CarFlex",
    href: "/projects/carflex",
    text: "Used-car pricing agent that collects AutoTrader.ca and Kijiji listings and prices them with a LightGBM model, replacing a 24/7 manual pricing operation.",
    metrics: [
      { v: "93%", l: "price accuracy" },
      { v: "80%", l: "of pricing work automated" },
      { v: "5 → 1", l: "people pricing per shift" },
    ],
    tags: ["LightGBM", "Web scraping", "FastAPI"],
  },
  {
    n: "03",
    name: "Sola POS",
    href: "/projects/sola-pos",
    text: "Commercial desktop point-of-sale for a restaurant and café, with a cashier-first interface, manager reports, and a self-contained install with no Docker.",
    metrics: [
      { v: "3", l: "cashiers using it" },
      { v: "4", l: "payment methods" },
      { v: "0", l: "Docker or manual setup" },
    ],
    tags: ["Electron", "React", "TypeScript", "FastAPI", "PostgreSQL"],
  },
];

const skillGroups = [
  {
    category: "LLM & Agentic AI",
    items: ["LLM Applications", "Agentic AI", "LangChain", "LangGraph", "MCP", "LLM Orchestration", "Prompt Engineering", "Text-to-SQL", "LLM-as-a-Judge", "Human-in-the-Loop"],
  },
  {
    category: "RAG & Retrieval",
    items: ["RAG", "RAG Evaluation", "Embeddings", "Semantic Search", "Hybrid Search (BM25 + Vector, RRF)", "Qdrant", "ChromaDB"],
  },
  {
    category: "LLM Providers",
    items: ["Anthropic Claude API", "Groq", "Ollama", "Hugging Face", "sentence-transformers"],
  },
  {
    category: "Backend & Systems",
    items: ["FastAPI", "SQLAlchemy", "REST APIs", "Async Python", "SSE Streaming", "Multi-Tenant Architecture", "sqlglot", "pytest"],
  },
  {
    category: "Databases & Infrastructure",
    items: ["PostgreSQL", "Supabase", "SQL Server", "SQLite", "Docker", "Git", "GitHub Actions", "Playwright", "Streamlit"],
  },
  {
    category: "Machine Learning & NLP",
    items: ["Scikit-learn", "PyTorch", "TensorFlow", "XGBoost", "LightGBM", "BERT"],
  },
  {
    category: "Programming",
    items: ["Python (Pandas, NumPy)", "SQL", "TypeScript"],
  },
  {
    category: "Frontend & Desktop",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Electron"],
  },
];

// Tier 2 — strong supporting projects
const strongProjects: {
  title: string;
  badges: string[];
  description: string;
  technologies: string[];
  github?: string;
  caseStudy?: string;
}[] = [
  {
    title: "Sola POS — Commercial Desktop POS System",
    badges: ["Freelance Project", "Live at Client"],
    description: "Commercial desktop POS for restaurants and cafés with an Electron, React, and TypeScript frontend and a FastAPI and PostgreSQL backend in a Clean Architecture monorepo. Delivers the full order lifecycle, multi-method payments, cash shifts, role-based access, and sales and staff reporting, with PostgreSQL and the backend bundled into a self-contained, Docker-free install.",
    technologies: ["Electron", "React", "TypeScript", "FastAPI", "PostgreSQL", "Clean Architecture"],
    github: "https://github.com/Mosapmohamd/Sola",
    caseStudy: "/projects/sola-pos",
  },
  {
    title: "NTI ChatBot — Bilingual RAG Assistant",
    badges: ["NTI Hire Ready", "5-Person Team"],
    description: "Built the grounded generation layer of an Arabic/English chatbot for nti.sci.eg that answers from official NTI sources with enforced citations, refuses uncovered topics, and replies in the question's language. Integrated the team's hybrid retriever (BGE-M3 on Qdrant + BM25 with RRF) for a Hit@5 of 0.92 on 112 queries, and built a 140-item eval set that cut false refusals from 35% to 5% on the dev set.",
    technologies: ["RAG", "Qdrant", "BGE-M3", "BM25", "Groq", "Ollama"],
  },
  {
    title: "Pathora — AI-Powered Career Assessment Platform",
    badges: ["Graduation Project", "Team Lead"],
    description: "Led a 9-person team building a full-stack platform for CV/JD-based job-title prediction, personalized exam generation, and course recommendations. Designed a dual-provider LLM layer (local Ollama or Hugging Face Inference API, switchable by one flag) tuned for 4GB VRAM, plus an LLM call-tracing system for cross-stack debugging.",
    technologies: ["FastAPI", "React 19", "Ollama", "Hugging Face Inference API", "LLM Tracing"],
    github: "https://github.com/Mosapmohamd/Pathora",
  },
  {
    title: "AI Technical Writing Agent",
    badges: ["Personal Project"],
    description: "A LangGraph writer-judge loop on local Ollama that scores drafts with Pydantic structured outputs and revises them, with a human approval gate built on LangGraph interrupt() and MemorySaver checkpoints, shipped as a Streamlit app and CLI.",
    technologies: ["LangGraph", "LLM-as-a-Judge", "Human-in-the-Loop", "Ollama", "Streamlit"],
    github: "https://github.com/Mosapmohamd/ai-technical-writing-agent",
  },
  {
    title: "Course Training Skills — Claude Skills Plugin",
    badges: ["Open Source", "Personal Project"],
    description: "A Claude Skills / Claude Code plugin that turns course requirements into a full training package: plan, timed agendas, activities, exercises, Jupyter notebooks, HTML/PPTX slides, assessments, and an instructor guide, in Arabic (RTL) and English with an automated consistency review.",
    technologies: ["Claude Skills", "Claude Code", "Arabic RTL", "Jupyter", "PPTX"],
    github: "https://github.com/Mosapmohamd/course-training-skills",
  },
];

// Tier 3 — project archive (smaller, more compact presentation)
const archiveProjects = [
  {
    title: "Multilingual Sentiment Analysis",
    description: "NLP pipeline over TripAdvisor and Quora Egypt datasets (Arabic + English), benchmarking Logistic Regression, SVM, LSTM, and BERT.",
    technologies: ["NLP", "BERT", "LSTM"],
    github: "https://github.com/Mosapmohamd/Sentiment-Analysis-for-TripAdvisor-and-Quora-Egypt",
  },
  {
    title: "Customer Churn Prediction Dashboard",
    description: "Streamlit dashboard built around a Random Forest model — 91% accuracy predicting churn risk.",
    technologies: ["Python", "Random Forest", "Streamlit"],
    github: "https://github.com/Mosapmohamd/customer-churn-prediction",
  },
];

const certifications = [
  { name: "AI Agents & LLM Engineering (7 courses: Agent Architecture, MCP, LangChain, LangGraph, Pinecone)", issuer: "365 Data Science", year: "2026", id: "", date: "November 2026", priority: 1 },
  { name: "Top 20 of 10,000+ trainees, Machine Learning Summer Training (Score: 100%)", issuer: "NTI", year: "2025", id: "", date: "September 2025", priority: 1 },
  { name: "Getting Started with Deep Learning", issuer: "NVIDIA", year: "2025", id: "", date: "September 2025", priority: 2 },
  { name: "Digitopia, AI & Software Track: Completed Stage 2", issuer: "Ministry of Communications and IT (MCIT)", year: "2025", id: "", date: "2025", priority: 2 },
  { name: "Deployment of ML Models; Deep Learning for Computer Vision", issuer: "ITI Mahara-Tech", year: "2025", id: "", date: "September 2024 – June 2025", priority: 2 },
  { name: "Digital Egypt Pioneers Program - Data Scientist", issuer: "DEPI", year: "2025", id: "DEPI Certificate", date: "November to May 2025", duration: "6 Months", priority: 1 },
  { name: "Machine Learning Course", issuer: "MLANG", year: "2024", id: "LLbRxQea11", date: "September 23, 2024", duration: "10 Hours", priority: 1 },
  { name: "Applied Deep Learning", issuer: "MLANG", year: "2025", id: "JACOy6OHbP", date: "June 19, 2025", duration: "2 Hours 50 Minutes", priority: 1 },
  { name: "Python Programmer Bootcamp", issuer: "365 Data Science", year: "2024", id: "CC-E08D606468", date: "10/11/2024", priority: 1 },
  { name: "Database Fundamentals", issuer: "Mahara Tech", year: "2024", id: "wpsFZYag4i", date: "18/09/24", duration: "2 Hour, 47 Minutes", priority: 1 },
  { name: "Data Scientist Career Track", issuer: "365 Data Science", year: "2024", id: "DD-5322621219", date: "20/11/2024", priority: 1 },
  { name: "Deep Learning with TensorFlow 2", issuer: "365 Data Science", year: "2024", id: "CC-7CA970BCF3", date: "16/11/2024", priority: 2 },
  { name: "The Machine Learning Process A-Z", issuer: "365 Data Science", year: "2024", id: "CC-1C4E864E7B", date: "05/11/2024", priority: 2 },
  { name: "SQL", issuer: "365 Data Science", year: "2024", id: "CC-955270FF20", date: "13/11/2024", priority: 2 },
  { name: "Statistics", issuer: "365 Data Science", year: "2024", id: "CC-E3933B1C3C", date: "11/11/2024", priority: 2 },
  { name: "Introduction to Data and Data Science", issuer: "365 Data Science", year: "2024", id: "CC-9E73C587DA", date: "10/11/2024", priority: 2 },
  { name: "Introduction to Python", issuer: "365 Data Science", year: "2024", id: "CC-991B002BB4", date: "05/11/2024", priority: 2 },
  { name: "Probability", issuer: "365 Data Science", year: "2024", id: "CC-F21B31A09E", date: "13/11/2024", priority: 2 },
  { name: "Mathematics", issuer: "365 Data Science", year: "2024", id: "CC-0D967FD405", date: "16/11/2024", priority: 2 },
  { name: "Data Manipulation with pandas", issuer: "DataCamp", year: "2025", id: "DataCamp Certificate", date: "AUG 09, 2025", duration: "4 HRS", priority: 3 },
  { name: "Intermediate Python", issuer: "DataCamp", year: "2025", id: "DataCamp Certificate", date: "AUG 07, 2025", duration: "4 HRS", priority: 3 },
  { name: "Joining Data with pandas", issuer: "DataCamp", year: "2025", id: "DataCamp Certificate", date: "AUG 16, 2025", duration: "4 HRS", priority: 3 },
  { name: "Supervised Learning with scikit-learn", issuer: "DataCamp", year: "2025", id: "DataCamp Certificate", date: "AUG 14, 2025", duration: "4 HRS", priority: 3 },
];

const topCertifications = certifications.filter((c) => c.priority === 1);

const timeline = [
  {
    title: "Freelance Full-Stack Developer",
    org: "Self-Employed · ecobel-eg.com",
    period: "2024 – Present",
    description: "Building and running live client products end to end, from storefront to database.",
    bullets: [
      "Built and run EcoBel's live Arabic-first (RTL) e-commerce store and staff accounting system: a Next.js 16 / React 19 storefront and a React admin, backed by two FastAPI services sharing one production Supabase PostgreSQL database",
      "Delivered catalog, search, cart, checkout, coupons, shipping, and order management, with prices, stock, and coupons computed server-side",
      "Manage schema changes and backups for the live database, with automated tests, type checks, and linting in both repos",
      "Built and deployed Sola POS, a commercial desktop point-of-sale system for a restaurant and café",
    ],
    current: true,
  },
  {
    title: "AI Engineer",
    org: "Core Business Solutions (CBS)",
    period: "November 2025 – September 2026",
    description: "Built production AI systems for pricing and enterprise business analytics, focusing on LLM orchestration, constrained Text-to-SQL, semantic retrieval, and agentic workflows.",
    bullets: [
      "Built CarFlex, a used-car pricing agent that pulls listings from AutoTrader.ca and Kijiji and prices them with a LightGBM model: 93% price accuracy, 80% of pricing work automated, pricing team cut from 5 people to 1",
      "Architected Eliara, a multi-tenant AI analytics platform over a 3.9GB SAP Business One database (378 tables, 464 views) for two client companies, with isolated data, caches, and audit trails",
      "Designed a two-model architecture (Claude Sonnet orchestrator, Claude Haiku SQL generator) behind a sqlglot AST validator and read-only safeguards, reducing unsafe and malformed SQL execution by ~67%",
      "Built hybrid retrieval (bge embeddings + BM25 with RRF) reaching 100% top-3 accuracy on a 90-question benchmark, plus agentic reasoning and real-time SSE streaming",
      "Deployed with Docker, backups, health monitoring, and audit logging, backed by 390+ tests covering security and isolation",
    ],
    current: false,
  },
  {
    title: "Python Instructor",
    org: "TM Academy",
    period: "November 2024 – November 2025",
    description: "Delivered a structured Python curriculum from fundamentals through object-oriented programming and file handling, with hands-on projects, assessments, and individual mentoring.",
    bullets: [],
    current: false,
  },
];

const teaching = [
  {
    title: "Python Instructor",
    org: "TM Academy",
    period: "November 2024 – November 2025",
    description: "Delivered a structured Python curriculum from fundamentals through OOP and file handling, contributing to 1,500+ learners trained across TM Academy and RTC.",
  },
  {
    title: "AI & Machine Learning Instructor",
    org: "Resala Training Center (RTC)",
    period: "July 2024 – Present",
    description: "Mentored students in applied ML with Python, Scikit-learn, and Pandas through Q&A sessions and structured feedback.",
  },
  {
    title: "Branch Board Member",
    org: "Resala Training Center (RTC), Nasr City",
    period: "January 2026 – Present",
    description: "Help lead a ~100-volunteer branch on a 7-member board (8–10 courses a month), handle partnership requests, and lead the build of the RTC Management System (volunteers, courses, attendance, evaluations) on Google Workspace.",
  },
  {
    title: "Organizing Committee (OC) Team Leader",
    org: "Resala Training Center (RTC)",
    period: "March 2024 – December 2025",
    description: "Led a 25-member organizing team, tracking learner progress and coordinating interventions to keep milestones on schedule.",
  },
];

const training = [
  { title: "Agentic AI Developer Trainee (294 hours)", issuer: "NTI Hire Ready · RAG, tool calling, LangGraph, MCP, multi-agent", period: "October 2026 – Present" },
  { title: "Generative AI Trainee", issuer: "DEPI · LLMs, RAG pipelines, fine-tuning", period: "November 2025 – July 2026" },
  { title: "AI for Business (120 hours)", issuer: "NTI", period: "October – December 2025" },
  { title: "Machine Learning Summer Training (120 hours)", issuer: "NTI · Top 20 of 10,000+ trainees", period: "August – September 2025" },
  { title: "Data Science Trainee", issuer: "DEPI", period: "October 2024 – May 2025" },
];

const linkClass = "text-link underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";

export default function Portfolio() {
  const otherProjects = [...strongProjects.filter((p) => !p.caseStudy), ...archiveProjects.map((p) => ({ ...p, badges: [] as string[] }))];
  const topCerts = certifications.filter((c) => c.priority === 1);
  const moreCerts = certifications.filter((c) => c.priority !== 1);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-6">
          <Link href="#top" className="inline-flex items-center gap-2 font-semibold rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
            Mosap.AI
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="hover:text-foreground focus-visible:outline-none focus-visible:text-foreground">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" aria-hidden />
                Download CV
              </a>
            </Button>
            <Button asChild variant="outline" size="icon" className="h-9 w-9">
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile Mosapmohamd">
                <Github className="h-4 w-4" aria-hidden />
              </a>
            </Button>
          </div>
        </div>
        <nav aria-label="Sections" className="flex gap-5 overflow-x-auto border-t border-border px-6 py-2 text-sm text-muted-foreground md:hidden">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="whitespace-nowrap py-1.5 hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-[1120px] gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
            <div className="flex flex-col items-start gap-6 lg:col-span-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
                <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
                B.Sc. AI, Excellent · Open to AI Engineer roles
              </p>
              <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl md:leading-[1.08]">
                I build LLM systems that keep working after the demo.
              </h1>
              <p className="max-w-2xl text-pretty text-lg text-muted-foreground">
                Retrieval, agents and Text-to-SQL, with the validation, tests and deployment around them. Based in Cairo, Egypt.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <a href="#case-studies">View case studies</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="/resume.pdf" download>
                    Download CV
                  </a>
                </Button>
              </div>
            </div>
            <dl className="divide-y divide-border self-start rounded-lg border border-border bg-card p-6 lg:col-span-4">
              {[
                { v: "93%", l: "price accuracy (CarFlex)", hot: true },
                { v: "100%", l: "top-3 retrieval (Eliara)", hot: true },
                { v: "1,500+", l: "learners taught", hot: false },
              ].map((s, i) => (
                <div key={s.l} className={`flex flex-col gap-1 ${i === 0 ? "pb-4" : i === 2 ? "pt-4" : "py-4"}`}>
                  <dd className={`font-mono text-3xl font-semibold tabular-nums ${s.hot ? "text-primary" : ""}`}>{s.v}</dd>
                  <dt className="text-sm text-muted-foreground">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Case studies */}
        <section id="case-studies" className="border-b border-border">
          <div className="mx-auto max-w-[1120px] px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight">Case studies</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Each one has a technical view and a product view: what I built, who it was for, and why I made the choices I did.
            </p>
            <div className="mt-10 space-y-4">
              {caseStudies.map((c) => (
                <article key={c.name} className="rounded-lg border border-border bg-card p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="flex items-baseline gap-4 text-2xl font-semibold">
                      <span className="font-mono text-sm text-primary">{c.n}</span>
                      {c.name}
                    </h3>
                    <div className="flex items-center gap-5 text-sm">
                      <Link href={`${c.href}#technical`} className={`inline-flex items-center gap-1 ${linkClass}`}>
                        Technical view <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                      <Link href={`${c.href}#product`} className={`inline-flex items-center gap-1 ${linkClass}`}>
                        Product view <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </div>
                  </div>
                  <p className="mt-3 max-w-3xl text-muted-foreground">{c.text}</p>
                  <div className="mt-5 flex flex-col gap-4 border-t border-border pt-5 md:flex-row md:items-end md:justify-between">
                    <dl className="flex flex-wrap gap-x-8 gap-y-3">
                      {c.metrics.map((m, i) => (
                        <div key={m.l}>
                          <dd className={`font-mono text-lg font-semibold tabular-nums ${i === 0 ? "text-primary" : ""}`}>{m.v}</dd>
                          <dt className="text-sm text-muted-foreground">{m.l}</dt>
                        </div>
                      ))}
                    </dl>
                    <p className="text-sm text-muted-foreground">{c.tags.join(" · ")}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Other projects */}
        <section id="projects" className="border-b border-border">
          <div className="mx-auto max-w-[1120px] px-6 py-20">
            <h2 className="text-2xl font-bold tracking-tight">Other projects</h2>
            <ul className="mt-8 divide-y divide-border rounded-lg border border-border bg-card">
              {otherProjects.map((p) => (
                <li key={p.title} className="flex flex-col gap-3 p-5 md:flex-row md:items-start md:justify-between md:gap-8">
                  <div className="max-w-3xl">
                    <h3 className="font-semibold">
                      {p.github ? (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </h3>
                    <p className="mt-1 text-muted-foreground">{p.description}</p>
                  </div>
                  <p className="shrink-0 text-sm text-muted-foreground md:max-w-[260px] md:text-right">{p.technologies.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-b border-border">
          <div className="mx-auto max-w-[1120px] px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight">Experience</h2>
            <ol className="mt-10 max-w-3xl space-y-10 border-l border-border pl-6">
              {timeline.map((t) => (
                <li key={t.title} className="relative">
                  <span aria-hidden className={`absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border-2 border-background ${t.current ? "bg-primary" : "bg-muted-foreground"}`} />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold">{t.title}</h3>
                    <span className="font-mono text-sm text-muted-foreground">{t.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{t.org}</p>
                  <p className="mt-2 text-muted-foreground">{t.description}</p>
                  {t.bullets.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-border">
                      {t.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>

            <h3 className="mt-16 text-xl font-semibold">Teaching and leadership</h3>
            <ul className="mt-6 max-w-3xl divide-y divide-border border-y border-border">
              {teaching.map((t) => (
                <li key={t.title + t.org} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium">
                      {t.title}, <span className="text-muted-foreground">{t.org}</span>
                    </p>
                    <span className="font-mono text-sm text-muted-foreground">{t.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Education, training, certifications */}
        <section id="education" className="border-b border-border">
          <div className="mx-auto grid max-w-[1120px] gap-12 px-6 py-20 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Education and training</h2>
              <div className="mt-6">
                <p className="font-semibold">B.Sc. in Artificial Intelligence, Excellent</p>
                <p className="text-sm text-muted-foreground">Helwan International Technology University (HITU), Cairo · 2022 – 2026</p>
                <p className="mt-1 text-sm text-muted-foreground">Graduation project: Pathora, led as team lead of 9.</p>
              </div>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {training.map((t) => (
                  <li key={t.title} className="py-3">
                    <p className="font-medium">{t.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {t.issuer} · {t.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Certifications</h2>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {topCerts.map((c) => (
                  <li key={c.name} className="py-3">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {c.issuer} · {c.date}
                    </p>
                  </li>
                ))}
              </ul>
              <details className="mt-4 group">
                <summary className={`cursor-pointer text-sm ${linkClass}`}>Show {moreCerts.length} more</summary>
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {moreCerts.map((c) => (
                    <li key={c.name} className="py-2.5">
                      <p className="text-sm font-medium">{c.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.issuer} · {c.date}
                      </p>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="border-b border-border">
          <div className="mx-auto max-w-[1120px] px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight">Tech stack</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {skillGroups.map((g) => (
                <article key={g.category} className="rounded-lg border border-border bg-card p-6">
                  <h3 className="font-semibold">{g.category}</h3>
                  <p className="mt-3 text-muted-foreground">{g.items.join(" · ")}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <div className="mx-auto grid max-w-[1120px] gap-12 px-6 py-20 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">Hiring for an AI engineer? Let&apos;s talk.</h2>
              <p className="text-muted-foreground">Open to AI Engineer roles. Email is the fastest way to reach me.</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={`mailto:${EMAIL}`} className={`font-mono ${linkClass}`}>
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={`font-mono ${linkClass}`}>
                    linkedin.com/in/mosap-abdel-ghany
                  </a>
                </li>
                <li>
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={`font-mono ${linkClass}`}>
                    github.com/Mosapmohamd
                  </a>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-2 px-6 py-6 text-sm text-muted-foreground">
          <p>© 2026 Mosap Abdel-Ghany</p>
          <p>Cairo, Egypt</p>
        </div>
      </footer>
    </div>
  );
}

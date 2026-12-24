import type { Dictionary } from "./types";

export const en: Dictionary = {
  skipToContent: "Skip to content",
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    process: "How I work",
    stack: "Stack",
    experience: "Experience",
    contact: "Contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    primary: "Primary",
    mobile: "Mobile",
  },
  cv: {
    download: "Download CV",
    es: "CV in Spanish",
    en: "CV in English",
  },
  lang: {
    switchTo: "Switch language",
    es: "ES",
    en: "EN",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  hero: {
    credential: "University Technician in Information Systems",
    title: "Technology,",
    em: "from analysis to operation",
    description:
      "I work in software development, databases, automation, applied artificial intelligence, infrastructure and technical support.",
    viewProjects: "View projects",
    photoAlt: "Portrait of Juan Cruz Mora",
  },
  askAi: {
    title: "MorAI",
    chatTitle: "Chat with MorAI",
    thinkingLabel: "Thinking…",
    doneLabel: "Thought for",
    prompt: "Suggestions",
    greeting:
      "Hi. Ask about my profile, projects, stack, or availability. Pick a suggestion to start.",
    youLabel: "You",
    assistantLabel: "Assistant",
    composerHint: "Pick a suggestion to send…",
    viewPortfolio: "View portfolio",
    openChat: "Open chat",
    openChatAria: "Open profile chat",
    fabTeaser: "MorAI answers questions about my profile and projects",
    askAnother: "Ask another",
    clearChat: "Clear chat",
    questions: {
      who: {
        label: "Who are you and what’s your focus?",
        steps: [
          "Reading the question",
          "Checking background and location",
          "Summarizing the professional focus",
        ],
        answer:
          "I’m Juan Cruz Mora, a University Technician in Information Systems (UNSJ) based in San Juan, Argentina. I’m continuing my studies in the Bachelor’s in Information Systems. I work in software development, databases, automation, applied AI, infrastructure, and technical support, and I’m looking for roles in any of those areas. I use AI agents to speed up design and delivery, and review every change before it goes in.",
      },
      projects: {
        label: "What products have you built, and what problem did each solve?",
        steps: [
          "Reading the question",
          "Scanning portfolio cases",
          "Summarizing each product",
        ],
        answer:
          "Chimento: children’s e-commerce (FastAPI + Next.js) with catalog, stock and payments. Studio Manager: Pilates studio management with a WhatsApp booking bot. Clínica San Juan: online medical appointments with a staff panel. Comandante: tables, kitchen, cashier and stock for restaurants (Go + React). MiKiosco: a point of sale that keeps selling offline. Arraigo: mining supplier accreditation with AI and an auditable rules engine. SafeShot: redacts sensitive data in screenshots. Ruta Minera SJ: positions, courses and mines for people seeking mining work in San Juan. Open each full case in the portfolio.",
      },
      "ai-work": {
        label: "How do you use AI agents day to day?",
        steps: [
          "Reading the question",
          "Mapping the agent workflow",
          "Connecting tools to real deliverables",
        ],
        answer:
          "I orchestrate agents (Cursor, Claude, Codex) to research, propose design, implement, review, and document. Models don’t decide alone: I define contracts, review diffs, and validate in a real environment. I also ship AI in product — OCR + rules + optional LLM in SafeShot, or attention bots synced with an admin panel. The technical decisions remain mine.",
      },
      stack: {
        label: "What stack do you work with today?",
        steps: [
          "Reading the question",
          "Grouping backend, frontend, and infra",
          "Prioritizing what I use most",
        ],
        answer:
          "Backend: Python/FastAPI, Go, TypeScript/Node, and REST APIs. Frontend: React, Next.js, and Tailwind. Data: PostgreSQL, SQLAlchemy/Prisma/Alembic, and Redis when needed. Infra: Docker, Linux, GitHub, Railway, Vercel, and AWS. On the AI side: agent orchestration and OCR/LLM pipelines. I choose tools according to the problem.",
      },
      safeshot: {
        label: "Tell me more about SafeShot and the AI angle",
        steps: [
          "Reading the question",
          "Reviewing the OCR/LLM pipeline",
          "Explaining privacy decisions",
        ],
        answer:
          "SafeShot hooks into ShareX after capture. A local FastAPI service runs OCR (Tesseract) and deterministic rules (emails, cards, tokens, IDs, etc.). The LLM is optional and requires consent per capture; if the service fails, the original is kept and automatic upload is disabled. It’s applied AI with a local-first mode and a safe fallback.",
      },
      available: {
        label: "Are you available, and how can I reach you?",
        steps: [
          "Reading the question",
          "Checking availability",
          "Sharing contact channels",
        ],
        answer:
          "Yes — open to roles, freelance projects, and technical conversations. Email juancruzmora26@gmail.com or reach me on LinkedIn (linkedin.com/in/juan-cruz-mora). You can also download the CV from the portfolio. I answer enquiries through both.",
      },
    },
  },
  about: {
    label: "About",
    title: "Information systems technician",
    em: "with a university degree",
    lead: "I hold a University Technician degree in Information Systems from Universidad Nacional de San Juan. I have experience in development, data, automation, infrastructure and user support, and can fill different roles within a technology team.",
    body: [
      "Between 2022 and 2024 I provided technical support and automated administrative tasks at Conectar Igualdad. Since 2024 I have developed, deployed and maintained software in production.",
      "I work daily with coding agents. I review every change before it goes in: the technical decisions remain mine. I am currently continuing my studies in the Bachelor's in Information Systems.",
    ],
    facts: [
      {
        term: "Education",
        items: [
          {
            name: "University Technician in Information Systems",
            detail: "Universidad Nacional de San Juan, 2020 – 2026 (completed)",
          },
          {
            name: "Bachelor's in Information Systems",
            detail: "Universidad Nacional de San Juan, 2020 – in progress",
          },
          {
            name: "Full Stack Web Development",
            detail: "Coderhouse, 2021",
          },
        ],
      },
      {
        term: "Languages",
        items: [
          { name: "Spanish", detail: "Native" },
          { name: "English", detail: "Intermediate (B1)" },
        ],
      },
    ],
  },
  projects: {
    label: "Projects",
    title: "Selected",
    em: "projects",
    text: "Eight systems for commerce, health, restaurants, mining and data protection. Each case presents the problem, the solution and the technical decisions.",
    openCase: "View case",
    close: "Close project",
    problem: "Problem",
    built: "What was built",
    decisions: "Technical decisions",
    stack: "Stack",
    screenshots: "Screenshots",
    repository: "Repository",
    demo: "Demo",
    walkthrough: "Watch walkthrough",
    walkthroughCaption: "Panel and bot walkthrough (anonymous demo)",
    moreOnGithub: "See more projects on GitHub",
    status: {
      shipped: "Available",
      "in-progress": "In progress",
      draft: "Draft",
    },
    items: {
      "ruta-minera": {
        tagline: "Platform that guides people looking for work in San Juan's mining industry.",
        problem: "People looking for mining work in San Juan find the information on positions, requirements, available courses and application channels scattered across many sources.",
        built: [
          "33 positions, each with a roadmap of requirements.",
          "50 local courses and degrees, filterable by type, format and position.",
          "Interactive map of 7 mines with their stage and application channel.",
          "PDF and Word CV analyzer that compares the CV with each position.",
          "Administration panel with authentication, auditing and backups.",
        ],
        decisions: [
          "The CV is analyzed on the user's device: it is neither sent nor stored.",
          "SQLite as the database and MapLibre for the map.",
          "Tests and deployment with Docker.",
        ],
        imageCaptions: {
          inicio: "Home page",
          minas: "Map of the mines",
          puestos: "Position search",
          cv: "CV comparison",
        },
        imageAlts: {
          inicio: "Ruta Minera SJ home page",
          minas: "Map of San Juan showing seven mines",
          puestos: "List of mining positions with filters by area",
          cv: "Screen for uploading a CV and comparing it with positions",
        },
      },
      comandante: {
        tagline:
          "Tables, kitchen, cashier and stock for several locations on one platform.",
        problem:
          "In a restaurant, the floor, the kitchen and the cashier must work with the same information. Without a shared system, orders get lost, a table can be charged twice, and the owner has to be on site to know the day's sales.",
        built: [
          "Floor plan with free and occupied tables, guests and running totals.",
          "Rounds that go from waiter to kitchen and come back as ready, filterable by station.",
          "Cashier with opening, reconciliation, and partial, combined or split payments.",
          "One menu for the whole business, with price and availability per branch.",
          "Owner, manager, cashier, waiter and kitchen roles, plus a platform panel.",
        ],
        decisions: [
          "Businesses are isolated in the database with Row-Level Security, not only in code.",
          "Idempotent writes: a retry after a network drop never charges twice.",
          "Versioned orders and bills so two people can't overwrite the same table.",
          "Exact decimal amounts; no money goes through a float.",
        ],
        imageCaptions: {
          mesas: "Floor plan",
          atencion: "Serving a table",
          cocina: "Kitchen orders",
          caja: "Cashier and reconciliation",
        },
        imageAlts: {
          mesas: "Comandante floor plan with free and occupied tables",
          atencion: "Comandante table service panel",
          cocina: "Kitchen screen with pending dishes",
          caja: "Cashier screen with balance and movements",
        },
      },
      mikiosco: {
        tagline:
          "Point of sale for corner stores that keeps operating without an internet connection.",
        problem:
          "A corner store works with queues, old equipment and an unstable connection. A system that is slow or depends on the internet ends up replaced by paper records.",
        built: [
          "Full sale by keyboard and scanner: scan, quantities, payment methods and change.",
          "Offline mode: sales stay in the local database and upload when the network returns.",
          "Customer credit accounts with payments and debt age.",
          "Bulk price updates by percentage or from the supplier's Excel or CSV list.",
          "Reconciliation by payment method, with owner and employee roles.",
        ],
        decisions: [
          "The register has its own IndexedDB database; the cloud gathers data but isn't required to sell.",
          "Sales are append-only: a void is a negative sale, so syncing never conflicts.",
          "Each sale gets a UUID v7 at the register, so uploading twice doesn't duplicate it.",
          "Business rules live in one package shared by the register and the API.",
        ],
        imageCaptions: {
          cobro: "Sale and payment",
          precios: "Price increase with preview",
          clientes: "Customer accounts",
          "sin-conexion": "Selling offline",
        },
        imageAlts: {
          cobro: "MiKiosco sale screen with the payment panel",
          precios: "Preview of a price increase in MiKiosco",
          clientes: "List of customers with outstanding credit",
          "sin-conexion": "MiKiosco selling without a connection",
        },
      },
      arraigo: {
        tagline:
          "Mining supplier accreditation with AI extraction and auditable verdicts.",
        problem:
          "A mining project in San Juan must prove it buys from local suppliers, and national and provincial rules define “local” differently. Today someone opens six documents per supplier and compares the data by hand.",
        built: [
          "Document upload and AI field extraction in the background.",
          "Cross-validation of tax ID, payroll, insurance coverage and expiry dates.",
          "Rules engine that returns the observed value against the required one for each regime.",
          "Dashboard with local purchasing against the project's target.",
          "Regulation simulator and human review queue.",
        ],
        decisions: [
          "Legal thresholds are versioned JSON files with an effective date, not code.",
          "If the model is unsure about a critical field, the document goes to human review.",
          "Evaluations are immutable: a new rule never rewrites history.",
          "The AI model can be swapped by configuration, including for a local one.",
        ],
        imageCaptions: {
          dashboard: "Mining company dashboard (fictional data)",
          verdict: "Verdict per regime",
          simulator: "Regulation simulator",
          review: "Human review",
        },
        imageAlts: {
          dashboard: "Arraigo dashboard with local purchasing percentage",
          verdict: "Supplier verdict with the detail of each rule",
          simulator: "Arraigo regulation change simulator",
          review: "Arraigo human review queue",
        },
      },
      clinica: {
        tagline:
          "Online medical appointments for patients and a management panel for staff.",
        problem:
          "A clinic needs patients to book on their own, with or without an account, and the front desk to manage doctors, schedules and appointments in one place.",
        built: [
          "Step-by-step booking by specialty, doctor, date and available time.",
          "Booking as a guest or with an account, and cancellation up to 2 hours before.",
          "Panel for patients, doctors, specialties, schedules and appointments.",
          "Dashboard with metrics and user management for administrators.",
        ],
        decisions: [
          "Free slots are computed on demand from the schedule and existing appointments.",
          "Short-lived access token and refresh token in an httpOnly cookie.",
          "Role permissions enforced on the server.",
          "Soft deletes to preserve history.",
        ],
        imageCaptions: {
          turno: "Appointment booking",
          medicos: "Doctor management (sample data)",
        },
        imageAlts: {
          turno: "Clinic appointment booking form",
          medicos: "Doctor list in the admin panel",
        },
      },
      safeshot: {
        tagline:
          "OCR/LLM pipeline for sensitive-data redaction in screenshots, integrated with ShareX.",
        problem:
          "When sharing support screenshots, demos, or documentation, it is easy to leak emails, cards, tokens, national IDs, tax IDs, bank accounts, or phone numbers. The risk appears after capture, once the image is ready for clipboard, disk, or remote upload.",
        built: [
          "ShareX pipeline extension at DoAfterCaptureJobs, before copy, save, or upload.",
          "Local FastAPI service that receives the image, runs Tesseract OCR, and applies deterministic detection rules.",
          "Optional LLM layer to strengthen detection, with explicit consent per capture.",
          "Original | redacted review flow inside ShareX, with continue or cancel.",
          "Reverse-engineering notes for ShareX v21.0.0 and a reproducible exportable patch.",
        ],
        decisions: [
          "Base mode is 100% local: OCR and rules run on-device; an external LLM is optional and requires explicit consent per capture.",
          "If the service does not respond, the original is kept, a warning is shown, and automatic upload for that capture is disabled.",
          "Pattern-based detection (email, Luhn cards, JWT, API keys, national ID, tax ID, bank account, phone) instead of relying only on a model.",
          "Evaluation with a synthetic dataset and service tests to validate OCR precision and limits.",
        ],
        imageCaptions: {
          before: "Before — sensitive data visible",
          after: "After — data redacted",
          "before-2": "Before — another test case",
          "after-2": "After — redaction applied",
        },
        imageAlts: {
          before: "Synthetic screenshot with visible sensitive data",
          after: "Same screenshot with sensitive data redacted",
          "before-2": "Second test screenshot with sensitive data",
          "after-2": "Second screenshot after redaction",
        },
      },
      chimento: {
        tagline:
          "Children's retail e-commerce: catalog, variants, inventory, and checkout.",
        problem:
          "A children's clothing store needs an online shop with catalog management, stock control, and a reliable purchase flow, without a rigid template constraining business logic.",
        built: [
          "FastAPI backend for catalog, products, and purchase operations.",
          "Next.js frontend for storefront, product browsing, and checkout experience.",
          "PostgreSQL persistence modeled around products, variants, and inventory.",
          "Payment gateway and shopping cart integration within the project scope.",
        ],
        decisions: [
          "Separate API and frontend to keep clear contracts between catalog, stock, and checkout.",
          "Use SQLAlchemy / SQL to model products and orders with explicit inventory control.",
          "Prioritize performance and SEO in the Next.js storefront layer.",
        ],
        imageCaptions: {
          home: "Store homepage",
          catalog: "Catalog with filters and search",
          product: "Product detail with variants",
        },
        imageAlts: {
          home: "E-commerce homepage",
          catalog: "Product listing with filters",
          product: "Product detail page",
        },
      },
      pilates: {
        tagline:
          "Studio management with a full-stack panel and WhatsApp booking agent.",
        problem:
          "A studio needs to centralize students, teachers, class slots, plans, and payment receipts, and offer a support channel that reduces friction when booking or checking availability.",
        built: [
          "Admin panel for students, teachers, schedules, bookings, plans, and payments.",
          "FastAPI + PostgreSQL backend and React frontend.",
          "WhatsApp bot as an attention agent for booking and inquiry, synced with the panel.",
          "Demonstration build with sample data and no real business identity.",
        ],
        decisions: [
          "Keep the web panel and messaging automation separate while sharing one source of truth.",
          "Use demo data to document the product without exposing real client information.",
          "Model bookings and plans as explicit backend domain, not only as UI forms.",
        ],
        imageCaptions: {
          login: "Anonymous studio demo login",
        },
        imageAlts: {
          login: "Studio demo login screen",
        },
      },
    },
  },
  process: {
    label: "How I work",
    title: "A defined process,",
    em: "stage by stage",
    steps: [
      {
        name: "Discovery",
        text: "I analyze how the organization works and what the system must solve.",
      },
      {
        name: "Modeling",
        text: "I define the entities, processes and scope before coding.",
      },
      {
        name: "API",
        text: "I design REST APIs with clear contracts, JWT auth and role permissions.",
      },
      {
        name: "Data",
        text: "I model the database around the domain, with PostgreSQL or MySQL.",
      },
      {
        name: "Interface",
        text: "I develop the web application in React and Next.js, designed for daily use.",
      },
      {
        name: "Integrations",
        text: "I integrate WhatsApp, payment gateways and WooCommerce stores.",
      },
      {
        name: "Deployment",
        text: "I publish and manage the application in the cloud.",
      },
      {
        name: "Support",
        text: "I maintain the system in production, resolve incidents and add improvements.",
      },
    ],
  },
  stack: {
    label: "Stack",
    title: "Technologies",
    em: "and tools",
    text: "The ones I currently use, from languages to integrations.",
    groups: {
      languages: "Languages",
      backend: "Backend",
      frontend: "Frontend",
      databases: "Databases",
      ai: "Applied AI",
      agents: "Coding agents",
      infra: "Cloud and DevOps",
      integrations: "Integrations",
    },
  },
  experience: {
    label: "Experience",
    title: "Professional",
    em: "background",
    roles: [
      {
        period: "2026 – present",
        role: "Web Developer",
        organization: "Lean on Agency Multimedia, remote",
        text: "I develop custom websites and online stores for clients in Argentina, Latin America, Spain and the United States.",
        results: [
          "I work on frontend, backend and integrations, and on maintaining and improving sites in production.",
          "I automated in Python the import of Bemohr's WooCommerce catalog from the supplier's API.",
          "I batch-update more than 1,700 products, with about 4,000 variants.",
        ],
      },
      {
        period: "2024 – present",
        role: "Full Stack Developer",
        organization: "Independent professional, remote",
        text: "I develop management and e-commerce systems with FastAPI, Next.js and PostgreSQL.",
        results: [
          "Appointment systems for a clinic and a Pilates studio.",
          "WhatsApp bot with a language model that books appointments and is the main service channel of those systems.",
          "Chimento Kids online store, with variants, inventory and a payment gateway: more than 100 sales since launch.",
        ],
      },
      {
        period: "2022 – 2024",
        role: "IT Support Technician",
        organization: "Conectar Igualdad, Argentine Ministry of Education",
        text: "I provided technical support to users and developed internal tools.",
        results: [
          "Python applications that automate administrative tasks, used by more than 500 people.",
          "More than 100 incidents resolved.",
        ],
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Available for",
    em: "roles and projects",
    text: "I consider roles in any technology area I can cover: development, data, automation, infrastructure or support. Also independent projects and technical consultations.",
    email: "Email",
  },
  footer: {
    toTop: "Back to top",
  },
};

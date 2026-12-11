export const companyContact = {
  name: "Shreepad Infotech",
  shortName: "SIT",
  email: "info@shreepadinfotech.com",
  phoneDisplay: "0522-4242233",
  phoneHref: "tel:+915224242233",
  whatsappNumber: "917905927718",
  whatsappDisplay: "+91 7905927718",
  whatsappHref:
    "https://wa.me/917905927718?text=Hello%20Shreepad%20Infotech%2C%20I%20would%20like%20to%20discuss%20a%20technology%20initiative.",
  addressLine1: "First Floor, 3/180, Vibhav Khand - 3, Gomti Nagar",
  addressLine2: "Near Kathauta Chauraha, Lucknow, Uttar Pradesh - 226010",
  mapsHref:
    "https://maps.google.com/?q=First+floor%2C+3%2F180%2C+Vibhav+khand+-3%2C+Gomti+Nagar%2C+Near+Kathauta+Chauraha%2C+Lucknow%2C+Uttar+Pradesh+226010",
};

export type IndustryItem = {
  id: string;
  label: string;
  headline: string;
  summary: string;
  imperatives: string[];
  focusAreas: string[];
  recommendedSlug: string;
};

export const industries: IndustryItem[] = [
  {
    id: "bfsi",
    label: "Banking & Financial Services",
    headline: "Resilient, compliant digital cores built for trust at speed.",
    summary:
      "We help financial institutions and fintech innovators modernize legacy onboarding, automate compliance checks, and launch intuitive customer portals with Zero-Trust security.",
    imperatives: [
      "Frictionless digital onboarding and omnichannel servicing",
      "Real-time transaction visibility and automated reconciliation",
      "Audit-ready security posture and role-based access governance",
    ],
    focusAreas: ["Core API Modernization", "Intelligent Document Processing", "Zero-Trust Cloud"],
    recommendedSlug: "cybersecurity",
  },
  {
    id: "healthcare",
    label: "Healthcare & Life Sciences",
    headline: "Connected care platforms powered by interoperable data.",
    summary:
      "Enable care teams and health platforms to unify patient journeys, streamline scheduling and reporting, and unlock responsible analytics while protecting sensitive records.",
    imperatives: [
      "Interoperable patient, clinic, and diagnostics workflows",
      "Privacy-first data pipelines and role-scoped clinical dashboards",
      "Automated administrative triage to reduce staff overload",
    ],
    focusAreas: ["Patient & Provider Portals", "Data Fabric & BI", "Privacy-By-Design"],
    recommendedSlug: "ai-data",
  },
  {
    id: "manufacturing",
    label: "Manufacturing & Energy",
    headline: "Connected operations from plant telemetry to executive insight.",
    summary:
      "Bridge ERP systems, field operations, and vendor ecosystems with real-time supply chain visibility, automated quality tracking, and predictive maintenance dashboards.",
    imperatives: [
      "Unified visibility across inventory, procurement, and dispatch",
      "Digitized field inspection and vendor collaboration portals",
      "Cloud-scalable reporting across multi-site operations",
    ],
    focusAreas: ["Operations Control Towers", "ERP & Workflow Integration", "Cloud Telemetry"],
    recommendedSlug: "cloud-infrastructure",
  },
  {
    id: "retail",
    label: "Retail & Consumer Commerce",
    headline: "Unified digital storefronts and smart fulfillment journeys.",
    summary:
      "Deliver fast, responsive omnichannel commerce experiences backed by real-time inventory sync, AI-assisted customer support, and conversion-focused product engineering.",
    imperatives: [
      "Sub-second mobile and web storefront performance",
      "Personalized search, catalog discovery, and loyalty experiences",
      "Automated order routing and customer service workflows",
    ],
    focusAreas: ["Composable Commerce", "AI Support Assistants", "Performance Engineering"],
    recommendedSlug: "digital-engineering",
  },
  {
    id: "hitech",
    label: "Technology & SaaS Platforms",
    headline: "Scale engineering velocity without compromising architecture.",
    summary:
      "Partner with dedicated full-stack, AI, and DevOps pods to accelerate product roadmaps, harden multi-tenant cloud infrastructure, and automate release quality.",
    imperatives: [
      "Multi-tenant SaaS architecture and developer API ecosystems",
      "Embedded generative AI features and usage telemetry",
      "Automated QA regression and zero-downtime CI/CD pipelines",
    ],
    focusAreas: ["Dedicated Engineering Pods", "AI Feature Integration", "DevSecOps & QA"],
    recommendedSlug: "managed-operations",
  },
  {
    id: "public",
    label: "Infrastructure & Public Sector",
    headline: "Accessible, dependable digital services built for citizen scale.",
    summary:
      "Deliver transparent, mobile-first service portals, document workflows, and secure cloud hosting designed for high reliability and broad accessibility.",
    imperatives: [
      "Accessible multilingual web portals and grievance workflows",
      "Tamper-evident audit trails and document management",
      "High-availability cloud operations and cost predictability",
    ],
    focusAreas: ["Citizen Service Portals", "Enterprise Consulting", "Managed Reliability"],
    recommendedSlug: "enterprise-consulting",
  },
];

export type SolutionBlueprint = {
  badge: string;
  sector: string;
  title: string;
  summary: string;
  architecture: string[];
  outcomeLabel: string;
  accent: "teal" | "indigo" | "slate";
  monogram: string;
};

export const solutionBlueprints: SolutionBlueprint[] = [
  {
    badge: "ILLUSTRATIVE ARCHITECTURE · BFSI",
    sector: "Digital Banking & Onboarding",
    title: "Frictionless KYC & Omnichannel Servicing Hub",
    summary:
      "Unified customer onboarding, automated document verification, and real-time service tracking built over modular microservices and Zero-Trust API gateways.",
    architecture: ["Next.js Portal", "Event-Driven APIs", "Zero-Trust IAM"],
    outcomeLabel: "Designed to cut onboarding turnaround from days to minutes",
    accent: "teal",
    monogram: "01",
  },
  {
    badge: "ILLUSTRATIVE ARCHITECTURE · HEALTHCARE",
    sector: "Clinical Data & Operations",
    title: "Connected Care & Diagnostic Intelligence Fabric",
    summary:
      "Interoperable scheduling, lab telemetry ingestion, and AI-assisted operational summaries engineered with strict role-based data isolation.",
    architecture: ["Governed Data Lake", "AI Workflow Copilot", "Audit Telemetry"],
    outcomeLabel: "Built for real-time clinic visibility and cleaner handoffs",
    accent: "indigo",
    monogram: "02",
  },
  {
    badge: "ILLUSTRATIVE ARCHITECTURE · ENTERPRISE OPS",
    sector: "Supply Chain & Commerce",
    title: "Cloud-Native Operations Control Tower",
    summary:
      "Centralized order orchestration, vendor SLA monitoring, and automated exception alerts running on elastic containerized cloud infrastructure.",
    architecture: ["Cloud-Native Mesh", "Automated CI/CD", "Observability"],
    outcomeLabel: "Engineered for 99.9%+ availability and peak-load resilience",
    accent: "slate",
    monogram: "03",
  },
];

export type InsightArticle = {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  takeaways: string[];
  promptSuggestion: string;
};

export const insights: InsightArticle[] = [
  {
    id: "agentic-readiness",
    tag: "AI & DATA PERSPECTIVE",
    readTime: "4 MIN READ",
    title: "Moving from Generative AI Pilots to Governed Enterprise Value",
    excerpt:
      "Why successful AI adoption starts with clean workflow boundaries, human-in-the-loop verification, and measurable operational KPIs.",
    takeaways: [
      "Audit repetitive, document-heavy workflows before selecting models.",
      "Design retrieval and access controls around existing enterprise permissions.",
      "Measure cycle-time reduction and accuracy weekly before scaling.",
    ],
    promptSuggestion: "How should we start a practical AI workflow automation pilot with clear governance?",
  },
  {
    id: "cloud-modernization",
    tag: "CLOUD ARCHITECTURE",
    readTime: "5 MIN READ",
    title: "Phased Legacy Modernization Without Disrupting Core Business",
    excerpt:
      "Using strangler-pattern APIs, containerized workloads, and automated testing to evolve critical systems without risky big-bang rewrites.",
    takeaways: [
      "Decouple high-change customer journeys behind a clean API gateway first.",
      "Establish automated regression suites prior to database or service splits.",
      "Track cloud unit economics alongside deployment frequency.",
    ],
    promptSuggestion: "What is the safest phased approach to modernize a legacy application to the cloud?",
  },
  {
    id: "security-by-design",
    tag: "CYBERSECURITY & TRUST",
    readTime: "4 MIN READ",
    title: "Security-by-Design: Making Resilience a Product Velocity Enabler",
    excerpt:
      "How shifting identity, dependency scanning, and threat modeling earlier in the SDLC eliminates costly late-stage rework.",
    takeaways: [
      "Standardize least-privilege access and secret rotation in CI/CD pipelines.",
      "Automate SAST, dependency checks, and security headers on every pull request.",
      "Pair periodic posture reviews with practical remediation sprints.",
    ],
    promptSuggestion: "How can we embed Zero-Trust security and compliance checks into our software delivery?",
  },
];

export const methodologyPillars = [
  {
    number: "01",
    title: "Discovery & Architecture First",
    description:
      "We align business outcomes, user journeys, and technical constraints upfront so every sprint builds toward measurable value.",
  },
  {
    number: "02",
    title: "AI-Augmented Engineering Pods",
    description:
      "Cross-functional senior engineers, designers, and cloud specialists delivering faster with modern tooling and rigorous code standards.",
  },
  {
    number: "03",
    title: "Security & Quality by Design",
    description:
      "Automated testing, observability, and Zero-Trust safeguards are built directly into our delivery pipelines—never bolted on late.",
  },
  {
    number: "04",
    title: "Long-Term Partnership",
    description:
      "Transparent communication, clean documentation, and dedicated post-launch operations that empower your internal teams.",
  },
];

export const careerTracks = [
  {
    title: "Full-Stack & Platform Engineers",
    focus: "Next.js, React, TypeScript, Node.js, and resilient API platforms.",
  },
  {
    title: "Cloud & DevSecOps Architects",
    focus: "Kubernetes, Terraform, CI/CD automation, and multi-cloud reliability.",
  },
  {
    title: "AI, Data & Analytics Specialists",
    focus: "Governed LLM workflows, RAG pipelines, and enterprise analytics.",
  },
  {
    title: "Product Designers & QA Leads",
    focus: "Enterprise UX systems, automated regression, and release quality.",
  },
];

export const companyValues = [
  {
    title: "Partner-First Accountability",
    description: "Direct access to senior engineers and solution architects from discovery through launch.",
  },
  {
    title: "Pragmatic Innovation",
    description: "AI and cloud choices grounded in security, maintainability, and measurable operational ROI.",
  },
  {
    title: "Engineering Craftsmanship",
    description: "Clean codebases, automated quality gates, and documentation that empowers internal teams.",
  },
  {
    title: "Zero-Trust Discipline",
    description: "Least-privilege access, compliance readiness, and resilient architecture built in from day one.",
  },
];

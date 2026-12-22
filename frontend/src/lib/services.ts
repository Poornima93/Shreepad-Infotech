import { Activity, BriefcaseBusiness, Cloud, Code2, Cpu, Globe, Headset, ShieldCheck, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  number: string;
  category: string;
  icon: LucideIcon;
  image: string;
  title: string;
  text: string;
  intro: string;
  details: string;
  tags: string[];
  deliverables: string[];
  outcomes: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "digital-engineering",
    number: "01",
    category: "EXPERIENCE & PLATFORMS",
    icon: Code2,
    image: "/images/stock/software-engineering.jpg",
    title: "Digital Engineering",
    text: "Design and build resilient web, mobile, and API platforms engineered for high adoption and long-term scale.",
    intro: "Modernize core digital products around human-centered experience, clean architecture, and reliable release velocity.",
    details:
      "From product discovery and design systems to full-stack platform engineering, we partner with business and technology leaders to deliver intuitive web, mobile, and API ecosystems that simplify complex operations.",
    tags: ["Product Engineering", "Web & Mobile", "API Platforms"],
    deliverables: [
      "Product discovery, UX architecture, and design systems",
      "Enterprise web and cross-platform mobile applications",
      "Microservices, API gateways, and legacy modernization",
      "Automated quality engineering and release orchestration",
    ],
    outcomes: [
      "Faster time-to-market with modular component architectures",
      "Consistent user experiences across customer and internal portals",
      "Maintainable codebases built for evolving business requirements",
    ],
    stack: ["Next.js & React", "TypeScript", "Node.js", "REST & GraphQL", "Mobile & PWA"],
  },
  {
    slug: "ai-data",
    number: "02",
    category: "COGNITIVE & ANALYTICS",
    icon: Cpu,
    image: "/images/stock/finance-analytics.jpg",
    title: "AI & Data Intelligence",
    text: "Operationalize enterprise data with practical generative AI, workflow automation, and decision-ready analytics.",
    intro: "Move beyond AI experimentation with governed data foundations and high-impact intelligent workflows.",
    details:
      "We help organizations evaluate AI readiness, unify fragmented data pipelines, and build domain-specific assistants and predictive analytics with clear human oversight, security guardrails, and measurable ROI.",
    tags: ["Generative AI", "Data Platforms", "Intelligent Automation"],
    deliverables: [
      "AI opportunity mapping and data readiness assessments",
      "Enterprise data pipelines, lakes, and BI reporting",
      "Retrieval-augmented assistants and workflow automation",
      "Responsible AI governance, evaluation, and guardrails",
    ],
    outcomes: [
      "Accelerated decision-making through unified operational visibility",
      "Reduced manual effort across document, support, and ops workflows",
      "Controlled pilot-to-production pathways with clear ROI tracking",
    ],
    stack: ["LLM Workflows", "RAG Pipelines", "Python & SQL", "Analytics BI", "Workflow Automation"],
  },
  {
    slug: "cloud-infrastructure",
    number: "03",
    category: "CLOUD & MODERNIZATION",
    icon: Cloud,
    image: "/images/stock/cloud-data-center.jpg",
    title: "Cloud & Infrastructure",
    text: "Architect secure, elastic cloud foundations with automated CI/CD, observability, and cost governance.",
    intro: "Build a scalable, high-availability cloud backbone tailored to your workloads, compliance needs, and budget.",
    details:
      "Whether migrating legacy workloads or building cloud-native platforms from scratch, our engineers design resilient infrastructure, infrastructure-as-code pipelines, and continuous monitoring that keep operations dependable.",
    tags: ["Cloud Migration", "DevOps & CI/CD", "FinOps & Scale"],
    deliverables: [
      "Cloud readiness assessments and phased migration roadmaps",
      "Containerized, serverless, and hybrid cloud architecture",
      "Infrastructure as Code (IaC) and automated CI/CD pipelines",
      "Observability, incident readiness, and cloud cost optimization",
    ],
    outcomes: [
      "Predictable release cycles with automated deployment guardrails",
      "Higher workload resilience and reduced infrastructure waste",
      "Clear visibility into cloud utilization and performance",
    ],
    stack: ["AWS / Azure / GCP", "Docker & Kubernetes", "Terraform", "GitHub Actions", "Observability"],
  },
  {
    slug: "cybersecurity",
    number: "04",
    category: "RISK & DIGITAL TRUST",
    icon: ShieldCheck,
    image: "/images/stock/cybersecurity-engineer.jpg",
    title: "Cybersecurity & Trust",
    text: "Safeguard customer trust and enterprise systems with proactive risk reviews, Zero-Trust design, and compliance.",
    intro: "Embed security-by-design across applications, cloud infrastructure, and identity workflows from day one.",
    details:
      "We work alongside engineering and leadership teams to uncover vulnerabilities early, strengthen identity and access controls, and establish pragmatic security baselines aligned with industry standards.",
    tags: ["Security Posture", "Zero-Trust IAM", "Compliance"],
    deliverables: [
      "Application, API, and cloud security posture assessments",
      "Identity, access management, and least-privilege reviews",
      "Secure SDLC integration and dependency hardening",
      "Compliance readiness and prioritized remediation roadmaps",
    ],
    outcomes: [
      "Reduced exposure across public-facing applications and APIs",
      "Audit-ready governance and clear remediation accountability",
      "Security integrated into delivery without slowing down teams",
    ],
    stack: ["Zero-Trust IAM", "OWASP Hardening", "Cloud Security", "DevSecOps", "Audit Readiness"],
  },
  {
    slug: "enterprise-consulting",
    number: "05",
    category: "STRATEGY & ARCHITECTURE",
    icon: BriefcaseBusiness,
    image: "/images/stock/team-collaboration.jpg",
    title: "Enterprise Consulting",
    text: "Align technology investments with business growth through modernization blueprints and architecture advisory.",
    intro: "Turn complex business priorities into executable digital roadmaps, vendor clarity, and measurable milestones.",
    details:
      "Before writing a single line of code, our senior architects and product strategists help map existing bottlenecks, evaluate build-vs-buy decisions, and sequence modernization initiatives that deliver value early.",
    tags: ["Digital Strategy", "Solution Architecture", "Process Modernization"],
    deliverables: [
      "Enterprise systems audit and modernization roadmaps",
      "Solution architecture and technology selection advisory",
      "Digital operating model and delivery pod setup",
      "Business case modeling and phased execution planning",
    ],
    outcomes: [
      "Clear alignment between executive goals and engineering execution",
      "Lower transformation risk via phased, value-backed milestones",
      "Elimination of redundant tools and fragmented workflows",
    ],
    stack: ["Enterprise Architecture", "Discovery Sprints", "ERP & CRM Integration", "Agile Governance"],
  },
  {
    slug: "managed-operations",
    number: "06",
    category: "QUALITY & RELIABILITY",
    icon: Activity,
    image: "/images/stock/it-helpdesk.jpg",
    title: "Quality & Managed Ops",
    text: "Sustain peak platform reliability with continuous monitoring, automated testing, and dedicated engineering support.",
    intro: "Keep mission-critical digital platforms fast, dependable, and continuously improving after launch.",
    details:
      "Great software succeeds in day-two operations. Our managed operations and quality engineering teams provide proactive monitoring, regression automation, performance tuning, and structured SLA-driven enhancements.",
    tags: ["Managed Services", "QA Automation", "SRE & Support"],
    deliverables: [
      "24/7 health monitoring, alerting, and incident triage",
      "Automated end-to-end, API, and performance testing suites",
      "Continuous patching, upgrades, and technical debt reduction",
      "Dedicated enhancement sprints and SLA reporting",
    ],
    outcomes: [
      "Higher platform uptime and faster mean-time-to-resolution",
      "Confidence on every release with automated test coverage",
      "Internal teams freed to focus on strategic product innovation",
    ],
    stack: ["Playwright & Jest", "APM Telemetry", "SLA Governance", "Performance Tuning"],
  },
  {
    slug: "website-development",
    number: "07",
    category: "WEB & E-COMMERCE",
    icon: Globe,
    image: "/images/stock/website-development.jpg",
    title: "Website Development",
    text: "Create fast, accessible websites and web platforms that turn visitor journeys into useful business outcomes.",
    intro: "Build a modern web presence around your audience, brand, and business goals.",
    details:
      "We design and develop responsive corporate websites, customer portals, and commerce experiences with clear information architecture, search-friendly foundations, and content tools your team can manage.",
    tags: ["Corporate Websites", "Web Applications", "E-commerce"],
    deliverables: [
      "Discovery, sitemap, user journeys, and responsive UX design",
      "Custom front-end and content-managed website development",
      "E-commerce, forms, analytics, and third-party integrations",
      "Accessibility, performance, SEO, and launch readiness reviews",
    ],
    outcomes: [
      "A consistent experience across phones, tablets, and desktops",
      "Faster page experiences with clear content and conversion paths",
      "A maintainable site that teams can confidently update and grow",
    ],
    stack: ["Next.js & React", "TypeScript", "CMS Integration", "Web Performance", "Accessibility"],
  },
  {
    slug: "mobile-app-development",
    number: "08",
    category: "MOBILE PRODUCTS",
    icon: Smartphone,
    image: "/images/stock/mobile-app-development.jpg",
    title: "Mobile App Development",
    text: "Deliver useful iOS and Android experiences with secure APIs, intuitive journeys, and reliable releases.",
    intro: "Turn mobile product ideas into polished applications that work naturally for customers and employees.",
    details:
      "From product discovery and interaction design to implementation and app-store readiness, we build native and cross-platform applications connected to secure, scalable backend services.",
    tags: ["iOS & Android", "Cross-Platform Apps", "Mobile APIs"],
    deliverables: [
      "Mobile product discovery, prototypes, and interaction design",
      "Native or cross-platform iOS and Android application development",
      "Secure API integration, notifications, and offline-ready workflows",
      "Device testing, release management, and app-store submission support",
    ],
    outcomes: [
      "Simple mobile journeys built around real user needs",
      "Reliable behavior across supported devices and operating systems",
      "A release foundation that supports ongoing product improvements",
    ],
    stack: ["React Native", "iOS & Android", "REST APIs", "Mobile QA", "App Store Delivery"],
  },
  {
    slug: "it-support-helpdesk",
    number: "09",
    category: "IT SUPPORT & SERVICE DESK",
    icon: Headset,
    image: "/images/stock/it-helpdesk.jpg",
    title: "IT Support & Helpdesk",
    text: "Keep people productive with responsive technical support, issue tracking, and dependable IT operations.",
    intro: "Give employees a clear, reliable path to resolve everyday technology issues.",
    details:
      "We help teams manage service requests, troubleshoot workplace technology, maintain user access, and coordinate escalations through documented service processes that keep business moving.",
    tags: ["Service Desk", "End-User Support", "IT Operations"],
    deliverables: [
      "Remote helpdesk and end-user troubleshooting workflows",
      "Incident, request, and escalation tracking with clear ownership",
      "User onboarding, access support, and device setup coordination",
      "Knowledge articles, service reporting, and recurring-issue reviews",
    ],
    outcomes: [
      "Faster, more consistent responses to common IT requests",
      "Clear visibility into issue ownership and resolution progress",
      "Fewer repeated problems through documented fixes and trend reviews",
    ],
    stack: ["Service Desk Workflows", "Incident Management", "Identity Support", "Knowledge Base", "SLA Reporting"],
  },
];

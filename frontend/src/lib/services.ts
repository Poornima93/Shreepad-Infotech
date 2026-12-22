import { Activity, BriefcaseBusiness, Cloud, Code2, Cpu, ShieldCheck } from "lucide-react";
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
    image: "/images/digital-engineering.svg",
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
    image: "/images/ai-data.svg",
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
    image: "/images/cloud-infrastructure.svg",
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
    image: "/images/cybersecurity.svg",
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
    image: "/images/enterprise-consulting.svg",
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
    image: "/images/managed-operations.svg",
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
];

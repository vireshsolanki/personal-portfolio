// ============================================
// PORTFOLIO DATA
// ============================================

export const personalInfo = {
  name: "Viresh Solanki",
  title: "Solutions Architect",
  tagline: "Building Resilient Systems on AWS",
  description: "Solutions Architect specializing in AWS cloud infrastructure, microservices architecture, and DevOps automation. I design systems that are secure, scalable, and built to last.",
  location: "Ahmedabad, Gujarat, India",
  email: "vireshsolanki58@gmail.com",
  phone: "+91 7043256368",
  photo: "/photo.jpeg?v=20250728",

  resume: {
    file: "/VireshSolanki.pdf",
    downloadName: "Viresh-Solanki-Resume.pdf",
    // Page images are pre-rendered from the PDF so the preview opens instantly
    // on every device. Regenerate with: npm run resume:preview
    pages: ["/resume/page-1.webp", "/resume/page-2.webp"]
  },

  social: {
    linkedin: "https://www.linkedin.com/in/viresh-solanki/",
    github: "https://github.com/vireshsolanki",
    medium: "https://medium.com/@vireshsolanki58",
    email: "mailto:vireshsolanki58@gmail.com"
  }
}

export const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "$5M+", label: "Transaction Volume Architected" },
  { value: "10K+", label: "Orders Every 30 Minutes" },
  { value: "6", label: "Startups Advised" },
  { value: "5", label: "Enterprise Clients" }
]

// ============================================
// CERTIFICATIONS, SHOWN AS A LIVE CREDLY BADGE
// ============================================
export const certifications = [
  {
    name: "AWS Certified Solutions Architect",
    level: "Associate",
    issuer: "Amazon Web Services",
    badgeId: "b131b442-865e-4770-b6cd-33e4347c796b",
    badgeImage: "/aws-sa-badge.png",
    credlyUrl: "https://www.credly.com/badges/b131b442-865e-4770-b6cd-33e4347c796b"
  }
]

export const awards = [
  {
    badge: "#135",
    name: "Platform 10",
    detail: "Top 250, Build What Moves India",
    url: "https://buildwhatmovesindia.com/top-250#:~:text=Platform%2010",
    action: "See us on the list"
  }
]

export const about = {
  lead: "Solutions Architect at Electromech Cloudtech Pvt. Ltd. with 3+ years designing cloud infrastructure on AWS. I work across the full stack of cloud, architecture, security, automation, and observability.",
  paragraphs: [
    "I specialize in transforming monolithic applications into microservices-based, containerized architectures on AWS. My work spans system design, disaster recovery automation, CI/CD pipelines, and security hardening, with a focus on building systems that are fault-tolerant and production-ready.",
    "Outside of my core role, I advise startups on cloud adoption and infrastructure strategy, helping early-stage teams build on AWS the right way from day one. I'm also the builder behind ExamWarp, an AI-powered SaaS platform helping students prepare for exams smarter, shipped entirely on free-tier infrastructure. Python (intermediate) and Go (learning) complement my infrastructure toolkit.",
  ]
}

// ============================================
// TECH STACK
// ============================================
export const techStack = [
  { name: 'AWS CLOUD' },
  { name: 'TERRAFORM' },
  { name: 'KUBERNETES' },
  { name: 'DOCKER' },
  { name: 'PYTHON' },
  { name: 'GO' },
  { name: 'ANSIBLE' },
  { name: 'LINUX' },
  { name: 'CI/CD' },
  { name: 'ARGOCD' },
  { name: 'JENKINS' },
  { name: 'GITLAB' }
]

export const skills = [
  {
    category: "Cloud & Infrastructure",
    items: ["AWS (Lambda, ECS, EC2, RDS, S3, Route53, VPC)", "CloudFormation", "Terraform", "Serverless Architecture", "Multi-AZ & DR Design", "Cost Optimization"]
  },
  {
    category: "DevOps & Automation",
    items: ["Jenkins", "GitHub Actions", "GitLab CI/CD", "AWS CodePipeline", "Shell Scripting", "Python (Intermediate)", "Go (Learning)"]
  },
  {
    category: "Containers & Orchestration",
    items: ["Docker", "Kubernetes", "ECS Fargate", "Microservices", "ArgoCD", "Helm"]
  },
  {
    category: "Security & Monitoring",
    items: ["IAM", "WAF", "GuardDuty", "CIS Benchmarks", "DDoS Mitigation", "CloudWatch", "Grafana", "Prometheus"]
  }
]

// ============================================
// EXPERIENCE
// ============================================
export const experience = [
  {
    title: "Solutions Architect",
    company: "Electromech Cloudtech Pvt. Ltd.",
    period: "Jan 2024 – Present",
    location: "Ahmedabad, Gujarat, India · Hybrid",
    description: "Designing and delivering cloud-native infrastructure and architecture solutions for enterprise and startup clients on AWS.",
    achievements: [
      "Architected a multi-tenant, Shopify-like commerce platform handling 10,000+ orders every 30 minutes, with data-layer tenant isolation that removed the need for per-tenant infrastructure",
      "Designed a fault-tolerant payment gateway processing $5M+ in transaction volume, using idempotent request handling, queue-based load leveling, and multi-AZ failover",
      "Led AWS DMS migrations of live production databases with zero record loss, using CDC replication and full row-level validation before cutover",
      "Deployed Apache Doris across roughly 5TB of data, powering real-time analytics dashboards over datasets that previously bottlenecked the warehouse",
      "Architected automated disaster recovery using Python Lambda functions orchestrated through Step Functions and AWS DRS, enabling one-click failover and failback",
      "Delivered the surrounding cloud foundation across client environments: monolith to containerized ECS Fargate modernization, Terraform and CloudFormation IaC, CI/CD automation, security hardening with WAF, IAM least-privilege and CIS benchmarks, and Grafana and Prometheus observability"
    ]
  }
]

// ============================================
// PROJECTS
// ============================================
export const projects = [
  {
    title: "Monolith to Microservices",
    description: "For apps that have outgrown one server.",
    points: ["Split into containerized services", "Each service scales on its own", "Up to 70% more efficient deployments"],
    tech: ["ECS Fargate", "Docker", "Terraform", "CI/CD"]
  },
  {
    title: "Zero-Downtime Database Migration",
    description: "Move your live database without stopping your business.",
    points: ["Zero record loss", "Zero downtime", "Every row validated before cutover"],
    tech: ["AWS DMS", "CDC", "RDS", "Python"]
  },
  {
    title: "Cloud Cost & Security Optimization",
    description: "Pay for what you use and close the gaps.",
    points: ["Right-sizing to cut waste", "Least-privilege access", "WAF, GuardDuty and CIS benchmarks"],
    tech: ["IAM", "WAF", "GuardDuty", "CloudWatch"]
  },
  {
    title: "Multi-Tenant OS for SaaS",
    description: "One platform that serves all your customers.",
    points: ["10,000 orders every 30 minutes", "Tenant data kept isolated", "No separate infrastructure per tenant"],
    tech: ["ECS", "RDS Multi-AZ", "Redis", "API Gateway"]
  }
]

// ============================================
// SIDE PROJECTS, SHOWN AS A COMPACT SKILLS LIST
// ============================================
export const sideProjects = [
  { title: "Fault-Tolerant Payment Gateway", skills: "SQS, Multi-AZ" },
  { title: "Real-Time Analytics Platform", skills: "Apache Doris, Kafka" },
  { title: "One-Click Disaster Recovery", skills: "AWS DRS, Step Functions" },
  { title: "Multi-Agent Workflow System", skills: "LangChain, Python" },
  { title: "AWS Pricing Calculator MCP", skills: "MCP, Python", url: "https://github.com/vireshsolanki/aws-calculator-mcp" },
  { title: "Certificate Authority for IAM Roles Anywhere", skills: "AWS KMS, X.509", url: "https://github.com/vireshsolanki/iam-roles-anywhere-automation" },
  { title: "ExamWarp", skills: "AI SaaS, Gemini", url: "https://examwarp.vireshsaas.in" },
  { title: "Debezium CDC Pipeline", skills: "AWS CDK, Kafka", url: "https://github.com/vireshsolanki/debezium-ui-aws-deployment" },
  { title: "OpenVPN with MFA", skills: "Shell, TOTP", url: "https://github.com/vireshsolanki/openvpn-repo" }
]

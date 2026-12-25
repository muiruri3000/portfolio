export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    num: "01.",
    question: "What roles and engagement models are you open to?",
    answer:
      "I am open to Backend (Python/Django), Cloud Solutions Architect (AWS), DevOps/Platform (Docker/Kubernetes), and AI Systems (MCP) roles — across on-site, hybrid, and remote teams as well as technical consulting engagements.",
  },
  {
    num: "02.",
    question: "How do you govern AI assistants connected to live business data?",
    answer:
      "In RentFlow and CleaHub, AI models never receive unrestricted database access. Tool calls run through scoped Model Context Protocol (MCP) servers with tenant-level ORM isolation, short-lived HMAC actor tokens or scoped API keys, live role verification, and deterministic financial grounding against live ledger snapshots.",
  },
  {
    num: "03.",
    question: "How do you work with business owners or technical partners on new builds?",
    answer:
      "Engagements follow four transparent milestones: workflow discovery in plain language, scoped architecture and clickable/functional prototype, iterative engineering with tests and staging reviews, and reproducible production deployment with clear handover documentation.",
  },
  {
    num: "04.",
    question: "Which projects are live in production versus controlled infrastructure proofs?",
    answer:
      "RentFlow (telmacsolutions.co.ke), CleaHub (cleahub.co.ke), and Ruiru Titans (ruirutitans.com) are live production platforms. The AWS Multi-AZ VPC/ALB/ASG/RDS and CloudWatch/SNS/Prometheus suite is explicitly labelled as an Infrastructure Proof built and stress-tested for architecture validation.",
  },
];

export type CertificationCategory =
  | "Certification"
  | "Training"
  | "Workshop"
  | "Internship"
  | "Badge";

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  category: CertificationCategory;
  credentialId?: string;
  credentialUrl?: string;
  fileUrl?: string; // Place PDF/image files in public/docs/certifications/ and reference as "/docs/certifications/file.pdf"
  previewUrl?: string; // Optional inline image/GIF preview displayed directly on the card
  description?: string;
  skills?: string[];
}

export const certificationsData: CertificationItem[] = [
  {
    title: "HackerRank Orchestrate",
    issuer: "HackerRank",
    date: "Jun 2026",
    category: "Badge",
    fileUrl: "/docs/certifications/hackerrank-orchestrate.jpg",
    previewUrl: "/docs/certifications/hackerrank-orchestrate.jpg",
    description:
      "Participated in the June 2026 edition of HackerRank's Orchestrate by building and deploying an AI agent. Final Rank: #1032 / 1,773.",
    skills: ["AI Agents", "Deployment", "Rank #1032 / 1,773"],
  },
  {
    title: "Project Internship — certwala.com",
    issuer: "IT-NetworkZ Infosystems Pvt. Ltd., Nagpur",
    date: "Feb – Apr 2026",
    category: "Internship",
    credentialId: "IIPLE90300",
    fileUrl: "/docs/certifications/it-networkz-internship.pdf",
    description:
      "6-week project internship (18 Feb – 4 Apr 2026) contributing to CertWala under the IT-NetworkZ technical team. Certificate issued 12 May 2026.",
    skills: ["CertWala", "Manual Testing", "QA", "Creative Design"],
  },
  {
    title: "Local Code to Live URL Workshop",
    issuer: "GFG KDKCE × AWS User Group Nagpur",
    date: "Mar 2026",
    category: "Workshop",
    fileUrl: "/docs/certifications/aws-local-code-to-live-url-workshop.pdf",
    description:
      "Certificate of Excellence for completing the AWS Cloud & Web Deployment workshop (6 March 2026).",
    skills: ["AWS", "Web Deployment", "Cloud Hosting"],
  },
  {
    title: "SQL for Data Analytics with AI",
    issuer: "Internshala Trainings × IITM Pravartak",
    date: "Sep 2025",
    category: "Training",
    credentialId: "j92e38q9gcx",
    credentialUrl: "https://trainings.internshala.com/verify_certificate",
    fileUrl: "/docs/certifications/internshala-sql-analytics-ai.pdf",
    description:
      "6-week online training covering SQL fundamentals, filtering and retrieving data, data manipulation, and advanced queries.",
    skills: ["SQL", "Data Analytics", "Queries", "AI"],
  },
  {
    title: "Core Java",
    issuer: "Internshala Trainings",
    date: "Jul 2025",
    category: "Training",
    credentialId: "2yzls5v2y9f",
    credentialUrl: "https://trainings.internshala.com/verify_certificate",
    fileUrl: "/docs/certifications/internshala-core-java.pdf",
    description:
      "8-week online training covering Java fundamentals, OOP, advanced Java, database handling, GUI programming, and Java with AI.",
    skills: ["Core Java", "OOP", "Database Handling", "Java & AI"],
  },
  {
    title: "Introduction to Prompt Engineering with GitHub Copilot",
    issuer: "Simplilearn | SkillUP",
    date: "Jun 2025",
    category: "Certification",
    credentialId: "8548617",
    fileUrl: "/docs/certifications/simplilearn-prompt-engineering.pdf",
    description:
      "Completed the online course on prompt engineering fundamentals and AI-assisted development with GitHub Copilot (30 June 2025).",
    skills: ["Prompt Engineering", "GitHub Copilot", "AI Workflows"],
  },
];

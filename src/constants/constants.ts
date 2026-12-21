/**
 * Copyright (c) 2026 Samuel Maina. All rights reserved.
 * This file contains personal portfolio content.
 * Do not copy, reuse, or republish it without written permission.
 */

import esheHero from "../assets/images/eshe_hero.png";
import esheServices from "../assets/images/eshe_services.png";
import esheDoctorApp from "../assets/images/eshe_doctor_app.png";
import esheUserApp from "../assets/images/eshe_user_app.png";
import esheLabs from "../assets/images/eshe_labs.png";

export const profile = {
  name: "Samuel Maina",
  fullName: "Samuel Maina Wanjiru",
  role: "Full Stack Software Engineer",
  headline: "Spring Boot | Node.js | React.js",
  location: "Nairobi, Kenya",
  email: "samuelmainaswe@gmail.com",
  phone: "+2547 11 516 786",
  links: {
    github: "https://github.com/samuelmaina",
    linkedin: "https://www.linkedin.com/in/samuel-maina-ke/",
    leetcode: "https://leetcode.com/u/samuelmayna/",
  },
};

export interface Project {
  id: number;
  title: string;
  description: string[];
  images: any[];
  tags: string[];
  skills: string[];
  source: string;
  visit?: string;
  heroku?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Eshe E-health",
    description: [
      "Developing a healthcare platform using <strong>Node.js</strong>, <strong>React.js</strong>, <strong>Tailwind CSS</strong>, and <strong>Amazon RDS (MySQL)</strong>, connecting patients with video consultations, ambulance services, pharmacies, and laboratory services.",

      "Implemented <strong>WebRTC</strong>-based video consultations with an AI-assisted clinical documentation workflow using the <strong>OpenAI API</strong>, <strong>Python</strong>, and <strong>AWS OpenSearch</strong> to support voice-to-notes transcription, symptom recording, and retrieval through RAG pipelines.",

      "Developed backend and frontend onboarding portals for laboratories, ambulance providers, and doctors. Implemented asynchronous processing of large KYC and compliance documents using Node.js streams (<strong>fs.createReadStream</strong>) to maintain responsive API performance.",

      "Implemented a feed suggestion API recommending nearby doctors, pharmacies, and laboratories based on patient ratings, reducing search friction and contributing to an additional <strong>KSh 200,000 in monthly product sales</strong>.",

      "Developed administration dashboards for laboratories, ambulance providers, and pharmacies, enabling administrators to manage sub-administrators, products, orders, and sales independently.",

      "Diagnosed and resolved React Native mobile application stability issues by expanding automated test coverage to <strong>90% using Jest</strong>, reducing reported crashes from 5 per 200 users to zero across Eshe (1,000+ downloads) and Eshe Doctor (50+ downloads).",
    ],
    images: [esheHero, esheServices, esheLabs, esheDoctorApp, esheUserApp],
    tags: [
      "Node.js",
      "React.js",
      "React Native",
      "Tailwind CSS",
      "Amazon RDS",
      "MySQL",
      "WebRTC",
      "OpenAI API",
      "Python",
      "AWS OpenSearch",
      "RAG",
      "Jest",
    ],
    skills: [
      "Healthcare Platform Development",
      "Backend API Development",
      "Real-Time Video Consultations (WebRTC)",
      "AI-Assisted Clinical Documentation",
      "RAG Pipelines and AWS OpenSearch",
      "Asynchronous Document Processing",
      "KYC and Compliance Workflows",
      "Recommendation Systems",
      "Multi-Tenant Administration Dashboards",
      "React Native Testing and Stability",
    ],
    source: "",
    visit: "https://esheehealth.co.ke",
  },
];

interface TimeLine {
  date: string;
  title: string;
  subtitle: string;
  description: string[];
}

// Professional experience matching the CV
export const timeline: TimeLine[] = [
  {
    date: "04/2026 – Present",
    title: "Full Stack Software Engineer (Freelance)",
    subtitle: "Eshe E-health · Nairobi, Kenya",
    description: [
      "Eshe E-health is a Kenyan telehealth startup delivering virtual consultations, home visits, prescription delivery, and lab sample collection to patients.",

      "Built full-stack lab, ambulance, and doctor onboarding portals (<strong>React.js</strong>, <strong>Tailwind CSS</strong>, <strong>Node.js/Express.js</strong>, <strong>Prisma</strong>, <strong>Amazon RDS MySQL</strong>) using <strong>TDD</strong> and stream-based parsing for large Excel and KYC/compliance files to cut memory overhead.",

      "Built a <strong>WebRTC</strong> video consultation workflow with <strong>OpenAI API</strong> voice-to-notes clinical documentation and a <strong>Python</strong> + <strong>AWS OpenSearch</strong> RAG pipeline for LLM diagnosis retrieval.",

      "Delivered admin dashboards and APIs for labs, ambulance providers, and pharmacies to manage sub-admins, products, payments, orders, and sales.",

      "Stabilized two <strong>React Native (Expo)</strong> apps (Eshe: 1,000+ downloads; Eshe Doctor: 50+ downloads), lifting <strong>Jest</strong> test coverage to 90% and cutting reported crashes from 5 per 200 users to zero.",

      "Configured agents and sub-agents in Claude Code Pro to streamline development workflows and achieve determinism.",
    ],
  },

  {
    date: "10/2024 – 03/2026",
    title: "Mid-Level Backend Software Engineer",
    subtitle: "Tanda · Nairobi, Kenya",
    description: [


      "Tanda is a Kenyan omnichannel mobile wallet and payments platform from Tanda(licensed as a Central Bank of Kenya eMoney issuer), letting consumers pay via * 712# and giving businesses and developers multi - network collections, payouts, and APIs",

      "Worked on payout and withdrawal across <strong>8 Spring Boot and Kafka microservices</strong> (using <strong>Azure Database for MySQL</strong>) for supplier payments, merchant disbursements, and general payouts, supporting <strong>$20M (~KES 2.589B)</strong> in volume for the first year without double spends on timeouts; validated the architecture with <strong>Test-Driven Development (TDD)</strong>, <strong>Testcontainers</strong>, <strong>WireMock</strong>, and <strong>Gatling/k6</strong> load tests.",

      "Built ledger support for <strong>KES</strong> and partner-converted <strong>Foreign Exchange</strong> payouts alongside hierarchical Head Office-to-outlet/agent Till accounts using materialized paths, hierarchical fund distributions & collections, versioned fee quotes, and maker-checker approval workflows for internal transfers.",

      "Isolated <strong>M-Pesa</strong> (B2C, Till, Paybill), <strong>PesaLink/bank</strong>, and mobile-money rail adapters in separate <strong>Kafka consumer groups</strong> and <strong>Dockerized workers</strong> with <strong>Redis</strong> caching, circuit breakers, IP- and correlation-verified callbacks, exponential-backoff webhooks, and dead-letter queues—preventing a degraded rail from stalling healthy payout traffic.",

      "Automated <strong>Central Bank of Kenya</strong> e-money trust-account parity checks, <strong>Aspect-Oriented Programming</strong> audit logging, and encrypted append-only journal/callback records to cut manual ops interventions and streamline regulatory audits.",

      "Mentored junior engineers on software engineering principles (<strong>SOLID</strong> and <strong>TDD</strong>) and trade-offs during task assignments and code reviews, reducing PR revisions and defects.",

      "Role concluded in March 2026 due to company-wide reorganization layoffs.",
    ]
  },

  {
    date: "01/2024 – 09/2024",
    title: "Mid-Level Full Stack Software Engineer",
    subtitle: "E&M Technologies · Nairobi, Kenya",
    description: [
      "E&M Technology House (Emtech) is a software development and systems integration company serving banking, finance, and public sector clients across Kenya and East Africa.",

      "Developed a power management application using <strong>Spring Boot</strong> and <strong>MySQL</strong>, implementing automated control mechanisms and <strong>MongoDB-backed IoT data storage</strong> to process over <strong>1,000 MQTT messages per second</strong>.",

      "Implemented automated unit, integration, and end-to-end testing using <strong>JUnit</strong>, <strong>Mockito</strong>, and <strong>REST Assured</strong> to strengthen application reliability and regression testing.",

      "Decomposed a monolithic tax analysis platform into <strong>Kafka-based microservices</strong>, reducing processing latency by <strong>100 ms over two months</strong>. Improved database performance for read-intensive workloads through targeted indexing, enhancing query efficiency. The platform saw an increase of <strong>20 clients</strong>.",

      "Optimized <strong>React.js</strong> dashboards using memoization and route-based lazy loading, reducing initial page load time by <strong>33%</strong> (2.1 s -> 1.4 s).",
    ],
  },

  {
    date: "01/2023 – 12/2023",
    title: "Junior Full Stack and Machine Learning Software Engineer",
    subtitle: "Ersilia Open-Source Initiative · Barcelona, Spain (Remote)",
    description: [
      "Ersilia Open Source Initiative is a Spanish tech nonprofit building open-source AI tools for drug discovery in the Global South, funded by research grants and philanthropy.",

      "Contributed to the development and enhancement of <strong>ErsiliaHub</strong>, an open-source drug discovery machine learning model consumption platform built in <strong>Node.js</strong>, <strong>React.js</strong> and <strong>MongoDB</strong>, supporting the consumption of over <strong>100 models</strong> by organizations in Cameroon and other Global South nations.",

      "Evaluated, tested, and retrained open-source ML models (in <strong>Python</strong>) and improved the <strong>Node.js</strong> API reliability through model input validation and automated endpoint testing with <strong>Jest</strong>, strengthening backend quality and reducing production issues.",

      "Developed <strong>GitHub Actions CI/CD pipelines</strong> to automate testing, model deployment and artifact publishing to <strong>Docker Hub</strong> and <strong>AWS S3</strong>. Established real-time application monitoring using <strong>Grafana</strong>, improving system observability and incident diagnosis.",
    ],
  },
];

export const education = [
  {
    date: "09/2017 – 12/2022",
    title: "Bachelor of Science in Computer Science",
    subtitle: "Moi University · Uasin Gishu, Kenya",
    description: [
      "<strong>Grade:</strong> Second Class Upper Division",
      "<strong>Relevant Coursework:</strong> Software Engineering Principles and Practices, Data Structures and Algorithms, Networking, Artificial Intelligence and Machine Learning.",
    ],
  },
];

// Technical skills matching the CV (SAMUEL_MAINA_RESUME_STD_v3)
export const skills = [
  {
    category: "Backend",
    items: [
      "Spring Boot",
      "Node.js (Express.js)",
      "Python",
      "Apache Kafka",
      "MySQL",
      "MongoDB",
      "Prisma",
      "Redis",
    ],
  },
  {
    category: "Frontend & Mobile",
    items: ["React.js", "Tailwind CSS", "React Native"],
  },
  {
    category: "Testing",
    items: [
      "Jest",
      "JUnit",
      "Mockito",
      "REST Assured",
      "Testcontainers",
      "WireMock",
      "Gatling",
      "k6",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: ["Azure", "AWS (RDS, S3)", "Docker", "GitHub Actions", "Grafana"],
  },
  {
    category: "AI & Search",
    items: ["OpenAI API", "RAG pipelines", "AWS OpenSearch", "Claude Code Pro"],
  },
  {
    category: "Problem Solving & Design",
    items: [
      "LeetCode 350+ questions",
      "Architectural Patterns and Best Practices"
    ],
  },
];

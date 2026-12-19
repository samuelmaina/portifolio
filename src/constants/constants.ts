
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
  role: "Software Engineer",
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
    images: [
      esheHero,
      esheServices,
      esheLabs,
      esheDoctorApp,
      esheUserApp,
    ],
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
      "Developing a healthcare platform using <strong>Node.js</strong>, <strong>React.js</strong>, <strong>Tailwind CSS</strong>, and <strong>Amazon RDS (MySQL)</strong>, using Test-Driven Development to connect patients with video consultations, ambulance services, pharmacies, and laboratory services.",

      "Implemented <strong>WebRTC</strong>-based video consultations with an AI-assisted clinical documentation workflow using the <strong>OpenAI API</strong>, <strong>Python</strong>, and <strong>AWS OpenSearch</strong> to support voice-to-notes transcription, symptom recording, and retrieval through RAG pipelines.",

      "Implemented backend and frontend onboarding portals for laboratories, ambulance providers, and doctors. Processed large KYC and compliance documents asynchronously using <strong>fs.createReadStream</strong>, maintaining responsive API performance.",

      "Implemented a feed suggestion API recommending nearby doctors, pharmacies, and laboratories based on patient ratings, reducing search time and contributing to <strong>KSh 200,000 in additional monthly product sales</strong>.",

      "Developed administration dashboards for laboratories, ambulance providers, and pharmacies, enabling administrators to manage sub-administrators, products, orders, and sales.",

      "Diagnosed and resolved React Native mobile application stability issues by expanding automated test coverage to <strong>90% using Jest</strong>, reducing reported crashes from 5 per 200 users to zero across Eshe (1,000+ downloads) and Eshe Doctor (50+ downloads).",
    ],
  },

  {
    date: "10/2024 – 03/2026",
    title: "Mid-Level Backend Software Engineer",
    subtitle: "Tanda · Nairobi, Kenya",
    description: [
      "Developed backend components of Tanda's digital wallet infrastructure using <strong>Spring Boot</strong> and <strong>Azure MySQL</strong>, supporting deposits, withdrawals, internal balance management, and real-time transaction tracking through integrations with external payment services.",

      "Developed and maintained <strong>Kafka-based microservices</strong> for financial transaction processing, integrating payment services and supporting transaction traceability and compliance requirements. The infrastructure processed <strong>$20 million (approximately KSh 2.589 billion)</strong> in transaction volume within its first three months.",

      "Implemented reconciliation mechanisms with different partners to handle failed transaction retries and dormant or non-existing recipient accounts, reducing manual operational interventions and delayed payouts.",

      "Mentored and guided junior engineers on software engineering principles and practices, including <strong>SOLID principles</strong> and <strong>Test-Driven Development (TDD)</strong>, through task assignments and code reviews, improving onboarding and reducing code review iterations and bugs.",

      "Implemented <strong>Aspect-Oriented Programming (AOP)</strong> to automate audit logging across application layers, improving transaction traceability and accountability within financial workflows.",
    ],
  },

  {
    date: "01/2024 – 09/2024",
    title: "Mid-Level Full Stack Software Engineer",
    subtitle: "E&M Technologies · Nairobi, Kenya",
    description: [
      "Developed a power management application using <strong>Spring Boot</strong> and <strong>MySQL</strong>, incorporating automated controls and <strong>MongoDB-backed IoT data storage</strong> to support processing of over <strong>1,000 MQTT writes and reads per second</strong>.",

      "Implemented automated unit, integration, and end-to-end testing using <strong>JUnit</strong>, <strong>Mockito</strong>, and <strong>REST Assured</strong> to strengthen application reliability and regression testing.",

      "Optimized a tax analysis platform by decoupling components of its monolithic backend into <strong>Kafka-based microservices</strong>, reducing processing latency by <strong>100 milliseconds within two months</strong>. Optimized database performance for read-intensive workloads through targeted indexing. The platform saw an increase of <strong>20 clients.</strong> .",

      "Optimized <strong>React.js</strong> dashboards using memoization, route-based lazy loading, and code splitting, reducing initial page load time by <strong>33%</strong>, from 2.1 seconds to 1.4 seconds.",

      "Containerized application environments using <strong>Docker Compose</strong> to improve deployment consistency across the company's cloud infrastructure.",
    ],
  },

  {
    date: "01/2023 – 12/2023",
    title: "Junior Full Stack and Machine Learning Software Engineer",
    subtitle: "Ersilia Open-Source Initiative · Barcelona, Spain (Remote)",
    description: [
      "Contributed to the development and enhancement of <strong>ErsiliaHub</strong>, a machine learning model consumption platform built using <strong>Node.js</strong>, <strong>React.js</strong>, and <strong>MongoDB</strong>, supporting the consumption of over <strong>100 open-source drug discovery machine learning models</strong> by organizations in Cameroon and other Global South nations.",

      "Improved API reliability through model input validation, automated backend endpoint testing using <strong>Jest</strong>, and error handling, strengthening backend quality and reducing production issues.",

      "Developed <strong>GitHub Actions CI/CD pipelines</strong> to automate model deployment, testing, and releases to <strong>Docker Hub</strong> and <strong>AWS S3</strong>.",

      "Established real-time application monitoring using <strong>Grafana</strong>, improving system observability and incident diagnosis.",
    ],
  },
];

export const education = [
  {
    date: "09/2017 – 12/2022",
    title: "Bachelor of Science in Computer Science Major",
    subtitle: "Moi University · Uasin Gishu, Kenya",
    description: [
      "<strong>Grade:</strong> Second Class Upper Division",
      "<strong>Relevant Coursework:</strong> Software Engineering Principles and Practices, Data Structures and Algorithms, Networking, Artificial Intelligence and Machine Learning.",
    ],
  },
];

// Technical skills matching the CV
export const skills = [
  {
    category: "Backend & Distributed Systems",
    items: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Apache Kafka",
      "MySQL",
      "MongoDB",
      "AWS OpenSearch",
    ],
  },
  {
    category: "Frontend",
    items: [
      "TypeScript",
      "React.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "Testing, Cloud & Tooling",
    items: [
      "JUnit",
      "Mockito",
      "Jest",
      "Docker",
      "GitHub Actions",
      "AWS (RDS, S3)",
      "Azure",
      "Grafana",
    ],
  },
  {
    category: "Problem Solving",
    items: [
      "Data Structures and Algorithms - 350+ leetcode problems done",
      "System Design",
    ],
  },
];

// src/constants/constants.ts
import esheHero from "../assets/images/eshe_hero.png";
import esheServices from "../assets/images/eshe_services.png";
import esheDoctorApp from "../assets/images/eshe_doctor_app.png";
import esheUserApp from "../assets/images/eshe_user_app.png";
import esheLabs from "../assets/images/eshe_labs.png";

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
    title: "Eshe E-health",
    description: [
      "Building a system (<strong>Spring Boot</strong>, <strong>React.js</strong>, <strong>Tailwind CSS</strong>, <strong>Amazon RDS for MySQL</strong>) offering video call consultations, ambulance, pharmacies, and lab services to patients.",
      "Implemented a real-time video call feature (using <strong>WebRTC</strong>) with AI-powered note-taking using <strong>OpenAI API</strong>, achieving near-perfect voice-to-notes transcription. Stored patient data in <strong>RAG</strong> pipelines to help doctors' querying, improving their diagnosis time greatly.",
      "Used <strong>Grafana</strong> for observability, resolving complex queries by making them faster and caching common drugs sold (using <strong>Redis</strong>), increasing customer count by 200 patients.",
      "Integrated multiple payment gateways, including <strong>Stripe</strong> for cards and <strong>M-Pesa</strong> SDK push for Kenyan users, expanding the platform's market reach.",
      "Used <strong>Claude Code</strong> to ensure 80% methods and line test coverage for mobile app code, reducing the Eshe (1K+ downloads) and Eshe Doctor (50+ downloads) mobile application crashes from 5 per 200 people to zero crashes.",
    ],
    images: [esheHero, esheServices, esheLabs, esheDoctorApp, esheUserApp],
    tags: [
      "React.js",
      "Tailwind CSS",
      "Spring Boot",
      "Amazon RDS",
      "MySQL",
      "WebRTC",
      "OpenAI API",
      "RAG / AI",
      "Redis",
      "Grafana",
      "M-Pesa",
      "Stripe",
    ],
    skills: [
      "Telemedicine Platform Architecture",
      "Real-Time Video Consultations (WebRTC)",
      "AI Voice-to-Notes & RAG Clinical Pipelines",
      "M-Pesa STK Push & Stripe Payment Gateways",
      "Observability (Grafana) & Redis Caching",
      "Mobile Test Coverage & Crash Reduction",
    ],
    source: "",
    visit: "https://esheehealth.co.ke",
    id: 1,
  },
];

interface TimeLine {
  date: string;
  title: string;
  subtitle: string;
  description: string[];
}

// Experience data matching resume
export const timeline: TimeLine[] = [
  {
    date: "04/2026 – Present",
    title: "Software Engineer (Part-time Freelance)",
    subtitle: "Eshe E-health · Nairobi, Kenya",
    description: [
      "Building a system (<strong>Spring Boot</strong>, <strong>React.js</strong>, <strong>Tailwind CSS</strong>, <strong>Amazon RDS for MySQL</strong>) offering video call consultations, ambulance, pharmacies, and lab services to patients.",
      "Implemented a real-time video call feature (using <strong>WebRTC</strong>) with AI-powered note-taking using <strong>OpenAI API</strong>, achieving near-perfect voice-to-notes transcription. Stored patient data in <strong>RAG</strong> pipelines to help doctors' querying, improving their diagnosis time greatly.",
      "Wrote Python scripts to automate dockerizing and hosting the backend and frontend on Digital Ocean’s VCS and publishing the apps to the Google Play Store and the Apple App Store. Monitored and debugged deployment and communication issues across software artifacts.",
"Wrote GitHub Actions workflows that ensured  100% test passing and code security checks before code was deployed to staging and production environments.",

      "Used <strong>Grafana</strong> for observability, resolving complex queries by making them faster and caching common drugs sold (using <strong>Redis</strong>), increasing customer count by 200 patients.",
      "Integrated multiple payment gateways, including <strong>Stripe</strong> for cards and <strong>M-Pesa</strong> SDK push for Kenyan users, expanding the platform's market reach.",
      "Used <strong>Claude Code</strong> to ensure 80% methods and line test coverage(standard for correctness in software) for mobile app code, reducing the Eshe (1K+ downloads) and Eshe Doctor (50+ downloads) mobile application crashes from 5 per 200 people to zero crashes.",
    ],
  },
  {
    date: "10/2024 – 03/2026",
    title: "Backend Software Engineer",
    subtitle: "Tanda · Nairobi, Kenya",
    description: [
      "Developed Tanda's wallet infrastructure (using <strong>Spring Boot</strong>, <strong>Azure for MySQL</strong>, Test-Driven Development), supporting deposits, withdrawals, internal balance management, and real-time transaction tracking while integrating with <strong>M-Pesa</strong> payment services. Wallet transactions stood at <strong>$20M (KSh 2.589 Billion)</strong> in the first 3 months. Mentored junior engineers and took part in code reviews.",
      "Created, maintained and debugged microservices (using <strong>Kafka</strong>) to process transactions and ensure financial compliance laid out by the Central Bank of Kenya and different Tanda customers.",
      "Created secure payment services (internal/external channels) with maker-checker controls by leveraging async callbacks & webhooks.",
      "Created and optimized different <strong>React.js</strong> (<strong>Tailwind CSS</strong>) dashboards by implementing memoization and route-based lazy loading, reducing the initial load time from 2.1s to 1.4s by code-splitting non-critical components (e.g., PDF preview, analytics charts) and memoizing expensive rendering (long tax bracket filters and commissions).",
      "Implemented Aspect Oriented Programming to automate audit logging at different application layers, ensuring financial-grade accountability (highly required in finance).",
    ],
  },
  {
    date: "01/2024 – 09/2024",
    title: "Full Stack Software Engineer",
    subtitle: "E&M Technologies · Nairobi, Kenya",
    description: [
      "Developed a power management application (<strong>Spring Boot</strong>, <strong>MySQL</strong>) with automatic controls (with <strong>MongoDB</strong> IoT fast data storage (10K+ readings/sec)). Implemented unit/integration/e2e tests (<strong>JUnit</strong>/<strong>Mockito</strong>/<strong>Rest Assured</strong>), ensuring 99.99% uptime and cutting debug time.",
      "Created different indices for read-heavy tables, reducing latency greatly. The application has been adopted by 1,000 clients.",
      "Optimized a tax analysis platform (<strong>Spring Boot</strong>, <strong>React.js</strong>) by decoupling some of the monolithic backend into <strong>Kafka</strong>-based microservices, cutting latency by 100ms in 2 months—enabling faster tax filings during peak season (in June).",
      "Redesigned frontend with <strong>Material UI</strong> and <strong>Tailwind CSS</strong>, ensuring a responsive, intuitive interface that reduced user errors by 15% and improved compliance reporting efficiency.",
      "Used <strong>Docker Compose</strong> for application deployment for consistent performance and predictability.",
    ],
  },
  {
    date: "01/2023 – 12/2023",
    title: "Full Stack and Machine Learning Software Engineer",
    subtitle: "Ersilia Open Source Initiative · Barcelona, Spain (Remote)",
    description: [
      "Improved ErsiliaHub (<strong>Node.js</strong>, <strong>React.js</strong>, and <strong>MongoDB</strong>) for machine learning model consumption, deploying 100+ machine learning models to organizations in Cameroon and other Global South nations.",
      "Got into Ersilia through the <strong>Outreachy Internship</strong> (under Ersilia Open-Source Initiative).",
      "Implemented <strong>Jest</strong> automated testing for the backend, achieving 99% test coverage. Ensured robust API endpoints, model input validation, and error handling, reducing production bugs massively and accelerating release time to minutes.",
      "Set up real-time system monitoring using <strong>Grafana</strong>, reducing incident resolution time greatly, and created GitHub CI/CD pipelines to automate model deployment, testing, and releases to Docker Hub and <strong>AWS S3</strong>.",
    ],
  },
];

export const education = [
  {
    date: "09/2017 – 12/2022",
    title: "BSc. Computer Science Major",
    subtitle: "Moi University · Uasin Gishu, Kenya",
    description: [
      "<strong>Grade:</strong> Second Class Upper Division",
      "<strong>Relevant Coursework:</strong> Software Engineering Principles and Practices, Data Structures and Algorithms, Networking, AI/ML",
    ],
  },
];

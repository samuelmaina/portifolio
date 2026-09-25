// src/constants/constants.js
import sokoni from "../assets/images/sokoni.png";
import mifugoCare from "../assets/images/mifugoCare.png";
import kikao from "../assets/images/kikao.png";
import raytracer from "../assets/images/raytracer.png";
import masoko_5 from "../assets/images/masoko_5.png";
import portifolio from "../assets/images/portifolio.png";
import funky_fellows from "../assets/images/funky_fellows.png";
import kikokotoo from "../assets/images/kikokotoo.png";
import guess_game from "../assets/images/guess_game.webp";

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
    title: "Sokoni",
    description: [
      `Developed a web-based online shop using <strong>Mongo</strong>, <strong>Express</strong>, <strong>Node</strong> and <strong>Ejs</strong>. Has dashboards for both sellers and shoppers which show profit, purchase analytics and balances.`, // removed the br tag
      `Carried out comprehensive  unit and integration  testing (using <strong>Jest</strong>) in the backend and end-to-end (using <strong>Selenium</strong>) automated testing which minimized production bugs and reduced development time by 30%.`, // removed the br tag
      `Layered some parts of the application according to the Clean Architecture paradigm by moving the business logic  and third party APIs to separate files which could be tested on their own. This improved test running time and reduced the test fragility.`, // removed the br tag
      "The shop allows Seller to add new products, edit product details and see their sales trends and profits",
    ],
    images: [sokoni], // Use the imported variable
    tags: ["Mongo DB", "Express", "Node", "Jest", "selenium", "EJS"],
    skills: [
      "Comprehensive Automated testing (unit, integrated, end-to-end)",
      "Test Driven Development",
      "Refactoring",
      "Clean Architecture",
      "GOF design patterns",
      "SOLID principles",
      "Dependancy Injection",
    ],
    source: "https://github.com/samuelmaina/sokoni",
    visit: "https://node-hosting-378518-rytjrjqyua-uc.a.run.app",
    id: 0,
  },
  {
    title: "Mifugo Care",
    description: [
      "A <strong>MERN</strong> web-based application that connects livestock farmers to vet services.",
      "Farmers post the symptoms and images of their ill animals. The systems then assigns the best vet based on nearness to customer,area of specialization and previous ratings.",
      "After the vet services, farmer rate services offered and make payment. ",
      "The platform allows vets to manage jobs by moving them from the 'assigned' to the 'done' category",
      "Implemented the backend APIs in <strong>TDD</strong> using <strong>jest</strong>. Implemented the builder pattern in the request responder",
    ],
    images: [mifugoCare], // Use the imported variable
    tags: ["React 16.8+ ", "Styled Components", "Express", "Mongo DB", "Jest"],
    skills: [
      "Comprehensive Automatedd testing (unit, integrated)",
      "Test Driven Development",
      "Refactoring",
      "GOF Design patterns",
    ],
    source: "https://github.com/samuelmaina/mifugo-care",
    // visit: "https://serene-taiga-98483.herokuapp.com/",
    heroku: true,
    id: 1,
  },
  {
    title: "Kikao",
    description: [
      "A <strong>PERN</strong> platform where developers can share ideas and connect. They start by creating accounts which hold their education, experience, and websites.",
      "They can post,comment and reply to posts.",
      "App allows <strong>CRUD</strong> operations on posts and comments.",
      "Still under development.",
    ],
    images: [kikao], // Use the imported variable
    tags: [
      "Typescript ",
      "React 16.8+ ",
      "Express ",
      "Redux and Thunk",
      "Postgres ",
      "Ant Designs",
      "Jest",
    ],
    skills: [
      "Comprehensive Automatedd testing (unit, integrated)",
      "Relational Database Design , Relationships",
    ],
    source: "https://github.com/samuelmaina/kikao",
    id: 7,
  },
  {
    title: "Ray Tracer",
    description: [
      "A 3D rendering application made in <strong>C++</strong>",
      "Uses linear algebra and mathematics to simulate real world placement of objects.",
      "using vectors manipulation(linear algebra) to render object into space",
      "Some of the concepts covered include <strong>Matrix</strong> operations(multiplication, scaling) and <strong>Determinants</strong> ",
    ],
    images: [raytracer], // Use the imported variable
    tags: ["C++", "CMake", "SDL2"],
    skills: [
      "OOP concepts",
      "OOP design",
      "Linear Algebra",
      "Performance Optimization",
    ],
    source: "https://github.com/samuelmaina/ray-tracer",
    id: 3,
  },
  {
    title: "Masoko Fedha",
    description: [
      "A react frontend application that shows cryptocurrency stats and news",
      "Shows overall cryptocurrency news and stats as well as for individual cryptos",
      "Application developed following good coding standards and practices.",
    ],
    images: [masoko_5], // Use the imported variable
    tags: ["React 16.8+", "Redux", "Ant Design"],
    skills: [
      "Refactoring",
      "UI Design",
      "Using Rapid API",
      "React 16.8+ hooks",
    ],
    source: "https://github.com/samuelmaina/masoko-fedha",
    visit: "https://masoko-fedha.vercel.app/",
    id: 2,
  },
  {
    title: "MLH Funky Fellows",
    description: [
      "Teamed up with 2 teammates to create our own NFT collection on the Solana blockchain.",
      "It's a <strong>dApp</strong> that allows users to mint from a collection of 50 MLH Funky Fellows and view their transactions on chain using <strong>SolanaFM</strong>. Users can also view their <strong>NFTs</strong> stored in their wallets.",
    ],
    images: [funky_fellows], // Use the imported variable
    tags: ["React", "Web 3", "Chakra UI"],
    skills: ["web 3", "blockchains", "NFTs"],
    source: "https://github.com/samuelmaina/mlh-nft-mint",
    visit: "https://devpost.com/software/mlh-funky-fellows",
    id: 20,
  },
  {
    title: "Elimu Coach",
    description: [
      "An application that simulates how computers converts between different number systems. Can convert from base 2 to base 62",
      "Application shows steps of conversion.",
    ],
    images: [kikokotoo], // Use the imported variable
    tags: ["React 1.8+", "Ant Design", "TypeScript"],
    skills: ["UI design", "React 16.8++"],
    source: "https://github.com/samuelmaina/elimu-coach",
    visit: "https://elimu-deployment.vercel.app/",
    id: 6,
  },
  {
    title: "Guess Game",
    description: [
      "A simple guess game app build using <strong>React Native</strong>",
      "The system guesses a number and continuously prompt the user to enter a guess",
      "Systems responds to with 'higher' and 'lower' messages until a correct guess(more like  a binary search)",
    ],
    images: [guess_game], // Use the imported variable
    tags: ["React Native", "Styled Components"],
    skills: ["Mobile Design and Development", "Refactoring"],
    source: "https://github.com/samuelmaina/guess-game",
    id: 5,
  },
];

interface TimeLine {
  date: string;
  title: string;
  subtitle: string;
  description: string[];
}

// Define the experience data as an array of objects
export const timeline: TimeLine[] = [
  {
    date: "09/2024 – Present",
    title: "Full Stack Software Engineer",
    subtitle: "Cooperative Bank (via Symphony Consultancy) · Nairobi, Kenya",
    description: [
      "Building a shareholder management system handling 200k+ shareholders and processing Kshs. 8 billion(US $ 70 million)  annually in dividends/bonds",
      "Implemented Spring Boot microservices with MySQL achieving 1M+ records/sec search and 20k RPS throughput",
      "Developed payment services with async callbacks/webhooks and maker/checker accountability",
      "Optimized React.js frontend (MUI/Bootstrap) with 20% faster load times via memoization/lazy loading",
      "Deployed applications via Docker Compose for consistent performance",
    ],
  },
  {
    date: "01/2024 – 09/2024",
    title: "Full Stack Software Engineer",
    subtitle: "E&M Technologies · Nairobi, Kenya",
    description: [
      "Built energy management system (Spring Boot/React.js adopted by 300+ clients) with IoT MongoDB storage (99.99% availability)",
      "Created automated tests (JUnit/Mockito/Rest Assured) ensuring fast hardware response times",
      "Reduced query latency by 30% through optimized database indexing",
      "Converted monolith to microservices using Kafka (100ms latency improvement in 2 months)",
      "Developed responsive UIs with Material UI/Tailwind CSS",
    ],
  },
  {
    date: "02/2023 – 01/2024",
    title: "Full Stack & ML Engineer",
    subtitle: "Ersilia · Remote (Barcelona, Spain)",
    description: [
      "Developed ML model deployment platform (Node.js/React.js/MongoDB) for global south researchers",
      "Implemented Redis caching/Kafka async processing for system reliability",
      "Integrated Grafana for real-time monitoring/visualization",
      "Automated CI/CD pipelines (Docker/GitHub Actions) for AWS S3/Docker Hub deployments",
      "Refactored 30+ ML models (5-15% accuracy improvements) using Python/NLP techniques",
      "Specialized in molecular NLP, generative models, and multitask drug structure learning",
    ],
  },
  {
    date: "09/2022 – 12/2022",
    title: "Frontend Engineer Intern",
    subtitle: "Solana Labs · Remote (San Francisco, USA)",
    description: [
      "Selected among top 3% of 5,000 applicants for MLH Fellowship",
      "Extended Solana Explorer (React.js app with 10M+ daily users)",
      "Built cluster status components (Tailwind CSS) improving user satisfaction by 5%",
      "Developed validator/stake distribution UI for blockchain blocks",
      "Created React hooks for Solana RPC API, reducing Rust codebase complexity",
    ],
  },
];

export const education = [
  {
    date: "09/2017 - 12/2022",
    title:
      "BSc. Computer Science (Second Class Upper Division, ~3.7 GPA equivalent)",
    subtitle: "Moi University, Kenya",
    description: [
      "<strong>Courses:</strong> Software Engineering Principles, Data Structures & Algorithms, Discrete Mathematics, AI/ML",
      "<strong>Achievements:</strong> -> Developer Circles from Facebook - Student Mentor-> Google Developer Student Clubs - Member",
      "<strong>Key Skills:</strong> Programming fundamentals, Algorithm design, Mathematical foundations for CS",
    ],
  },
  {
    date: "01/2013 - 12/2016",
    title: "High School Diploma (KCSE 73 points)",
    subtitle: "Kiambu High School, Kenya",
    description: [
      "<strong>Courses:</strong> Mathematics, Sciences, Computer Studies, Literature & Languages",
      "<strong>Leadership:</strong> -> Math Club Vice Chair -> Academic Captain",
      "<strong>Preparation:</strong> Strong STEM foundation for university studies",
    ],
  },
];

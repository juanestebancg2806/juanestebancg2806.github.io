import type { Experience } from "../types/cv";

export const experience: Experience[] = [
  {
    date: "11/2025 — Present",
    role: "Senior Software Engineer",
    company: "MoneyGram",
    responsibilities: [
      "Leading the development of a full-stack reporting platform across web, mobile, and backend, leveraging AI-assisted tools (Cursor + Claude) to accelerate architecture decisions, code reviews, and feature optimization.",
      "Designing and implementing backend services with Node.js and Express, including a tRPC BFF layer for type-safe frontend-backend communication, and building cross-platform frontends with React Native Web, Next.js, and TypeScript.",
      "Integrated Amazon SQS FIFO queues to decouple and orchestrate worker processing; scaled the worker fleet on ECS with autoscaling policies based on queue depth and message age, and implemented PostgreSQL connection budgeting to support safe horizontal scaling under high load.",
      "Defined and maintained a Turborepo monorepo architecture and refactored GitLab CI/CD pipelines with modular scripts, build optimization, and parallel execution for streamlined deployments.",
    ],
    stack: [
      "TypeScript",
      "React Native",
      "Next.js",
      "Node.js",
      "Express.js",
      "tRPC",
      "Turborepo",
    ],
  },
  {
    date: "09/2024 — 11/2025",
    role: "Software Engineer",
    company: "CI&T",
    responsibilities: [
      "Developed backend services with Java 11, Spring Boot, and GraphQL (DGS); designed Node.js APIs for modern frontend applications.",
      "Built scalable micro-frontend platforms using React and Feature Hub.",
      "Mentored interns and guided their onboarding to production projects with Next.js and Java Spring Boot.",
    ],
    stack: [
      "TypeScript",
      "React.js",
      "Java 11",
      "Spring Boot",
      "GraphQL",
      "Node.js",
    ],
  },
  {
    date: "02/2024 — 09/2024",
    role: "Technical Lead, part-time",
    company: "Felix Vita",
    responsibilities: [
      "Led frontend and mobile development of a generative AI healthcare product — website with Astro + Sanity, mobile app with React Native (Expo), Redux, WebSockets (STOMP), deep linking, and Maestro E2E testing, deployed via AWS Amplify + EAS to iOS and Android.",
      "Built backend with Python (FastAPI) and Java (Spring Boot, Spring Cloud) microservices; integrated AWS Cognito for auth, SES for transactional email, and delivered a Twilio SMS backend with Celery, Redis, and PostgreSQL.",
      "Provisioned AWS infrastructure (EC2, ECR, IAM, Route53) with Terraform and automated CI/CD pipelines with GitHub Actions for development and production deployments.",
    ],
    stack: [
      "Astro",
      "React Native",
      "Expo",
      "React.js",
      "Sanity",
      "FastAPI",
      "Spring Boot",
      "Terraform",
      "AWS",
    ],
  },
  {
    date: "02/2023 — 09/2024",
    role: "Full Stack Developer",
    company: "Bld.ai",
    responsibilities: [
      "Led front-end development of a machine learning application for British Petroleum — a calculator-style interface in React and TypeScript; owned architecture, styling, and maintainability.",
      "Contributed to Node.js backend development supporting front-end features and data processing workflows.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Redux-Toolkit",
      "Tailwind",
      "Node.js",
      "DynamoDB",
    ],
  },
  {
    date: "08/2022 — 01/2023",
    role: "Machine Learning Engineer, part-time",
    company: "Deepvision",
    responsibilities: [
      "Trained and optimized neural networks for makeup product classification using Python, TensorFlow, and Scikit-learn; participated in AWS cloud deployment.",
    ],
    stack: ["Python", "TensorFlow", "Scikit-learn", "AWS"],
  },
  {
    date: "01/2022 — 02/2023",
    role: "Full Stack Developer",
    company: "Perficient Latin America",
    responsibilities: [
      "Developed e-commerce backend features with Java 8 and Spring Boot; built frontend features with Angular and React.",
    ],
    stack: ["TypeScript", "React.js", "Angular", "Java 8", "Spring Boot"],
  },
];

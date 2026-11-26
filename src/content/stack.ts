import type { StackCategory } from "../types/cv";

/** Order matches grid (row-first: Languages | Frontend, …). */
export const stackCategories: StackCategory[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java"],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "React Native",
      "Expo",
      "Next.js",
      "Astro",
      "Redux-Toolkit",
      "Tailwind",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "tRPC",
      "Spring Boot",
      "Spring Cloud",
      "GraphQL",
      "FastAPI",
      "Celery",
    ],
  },
  {
    title: "Cloud & infra",
    items: [
      "AWS",
      "Terraform",
      "Docker",
      "ECS",
      "SQS",
      "EC2",
      "RDS",
      "S3",
      "DynamoDB",
      "Cognito",
      "SES",
      "Amplify",
      "Turborepo",
      "GitLab CI/CD",
      "GitHub Actions",
    ],
  },
  {
    title: "AI & ML",
    items: [
      "LangChain",
      "LangGraph",
      "TensorFlow",
      "Scikit-learn",
      "NumPy",
      "Pandas",
    ],
  },
];

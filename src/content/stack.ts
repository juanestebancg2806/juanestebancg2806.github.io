import type { StackCategory, StackTone } from "../types/cv";

interface StackToneMeta {
  swatch: string;
  textColor: string;
  backgroundColor: string;
  borderColor: string;
}

export const stackToneMeta: Record<StackTone, StackToneMeta> = {
  violet: {
    swatch: "bg-violet-text",
    textColor: "text-violet-text",
    backgroundColor: "bg-violet-fill",
    borderColor: "border-violet-border",
  },
  blue: {
    swatch: "bg-blue-text",
    textColor: "text-blue-text",
    backgroundColor: "bg-blue-fill",
    borderColor: "border-blue-border",
  },
  teal: {
    swatch: "bg-teal-text",
    textColor: "text-teal-text",
    backgroundColor: "bg-teal-fill",
    borderColor: "border-teal-border",
  },
  amber: {
    swatch: "bg-amber-text",
    textColor: "text-amber-text",
    backgroundColor: "bg-amber-fill",
    borderColor: "border-amber-border",
  },
  rose: {
    swatch: "bg-rose-text",
    textColor: "text-rose-text",
    backgroundColor: "bg-rose-fill",
    borderColor: "border-rose-border",
  },
};

/** Order matches mockup grid (row-first: Languages | Frontend, …). */
export const stackCategories: StackCategory[] = [
  {
    title: "Languages",
    tone: "violet",
    items: ["TypeScript", "JavaScript", "Python", "Java"],
  },
  {
    title: "Frontend",
    tone: "blue",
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
    tone: "teal",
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
    tone: "amber",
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
    tone: "rose",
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

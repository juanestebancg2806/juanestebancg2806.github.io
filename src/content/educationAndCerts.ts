import type { Activity } from "../types/cv";

/** Maps mockup fields: title, date, org → description, note → additionalInfo */
export const education: Activity[] = [
  {
    title: "MSc, Applied Artificial Intelligence",
    date: "08/2026 — Present",
    description: "Universidad Icesi",
  },
  {
    title: "B.Sc, Computer Science",
    date: "01/2017 — 09/2022",
    description: "Pontificia Universidad Javeriana Cali",
    additionalInfo: "Emphasis on data engineering.",
  },
];

export const additionalActivity: Activity[] = [
  {
    title: "Teaching Assistant",
    date: "2019 — 2021",
    description: "Pontificia Universidad Javeriana Cali",
    additionalInfo:
      "Supported courses on logic, automata, UML/Event-B, algorithm design, and Oracle database labs (SQL/PLSQL).",
  },
];

export const certifications: Activity[] = [
  {
    title: "Terraform Associate (004)",
    date: "08/2026",
    description: "HashiCorp",
    credentialLink:
      "https://www.credly.com/badges/0248232b-3220-4a82-a1f2-0553fc2b9215/public_url",
  },
  {
    title: "Solutions Architect – Associate (SAA-C03)",
    date: "06/2026",
    description: "Amazon Web Services",
    credentialLink:
      "https://www.credly.com/badges/ecf9f70b-6f27-46bd-9936-d2ed2f081526/linked_in?t=th52tf",
  },
  {
    title: "Graph Developer – Associate",
    date: "09/2024",
    description: "Apollo GraphQL",
    credentialLink:
      "https://www.apollographql.com/tutorials/certifications/111fbb06-5552-4557-a148-9d079351ce65",
  },
];

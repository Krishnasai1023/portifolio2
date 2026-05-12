import type { Metadata } from "next";

import { PERSONAL_INFO } from "@/constants";

export const siteConfig: Metadata = {
  title: `${PERSONAL_INFO.fullName} | ${PERSONAL_INFO.title}`,
  description:
    "Portfolio of Vallabhaneni Gopi Krishna Sai, a software developer focused on full-stack engineering, computer vision, and AI-enabled automation.",
  keywords: [
    "software developer",
    "full stack developer",
    "MERN stack",
    "Django",
    "Spring Boot",
    "machine learning",
    "deep learning",
    "computer vision",
    "Power BI",
    "Python",
    "Java",
    "SQL",
    "portfolio",
  ] as Array<string>,
  authors: {
    name: PERSONAL_INFO.fullName,
    url: PERSONAL_INFO.github,
  },
} as const;

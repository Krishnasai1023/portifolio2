import { FiMail } from "react-icons/fi";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

export const PERSONAL_INFO = {
  fullName: "Vallabhaneni Gopi Krishna Sai",
  displayName: "Krishna Sai",
  title: "Software Developer",
  education:
    "B.Tech in Computer Science and Engineering at KLEF Deemed To Be University",
  graduation: "May 2026",
  gpa: "8.72/10.0",
  location: "Vijayawada",
  email: "2200031732cseh@gmail.com",
  phone: "+91 9849321358",
  linkedin: "https://www.linkedin.com/in/krishna-sai-08597a28a",
  github: "https://github.com/Krishnasai1023",
  headline: "Building secure, intelligent software experiences.",
  summary:
    "Results-driven software developer with a strong foundation in C, Java, Python, and SQL, focused on full-stack product delivery, AI-enabled automation, and user-centric web experiences.",
} as const;

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Framer Motion",
    image: "framer.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Stripe",
    image: "stripe.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
] as const;

export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: PERSONAL_INFO.linkedin,
  },
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: PERSONAL_INFO.github,
  },
  {
    name: "Email",
    icon: FiMail,
    link: `mailto:${PERSONAL_INFO.email}`,
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Graphql",
    image: "graphql.png",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "React Native",
    image: "reactnative.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Tauri",
    image: "tauri.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Go",
    image: "go.png",
    width: 60,
    height: 60,
  },
] as const;

export const PROJECTS = [
  {
    title: "AI-Driven Online Proctoring System",
    description:
      "Built during my Full Stack Development internship at Prasunet Company, this Flask-based platform combines YOLOv8 object detection and MediaPipe facial recognition to flag suspicious activity in real time and improve exam integrity.",
    image: "/projects/project-1.png",
  },
  {
    title: "Hand Gesture Controlled Mouse",
    description:
      "A computer vision project built with OpenCV and Python that translates hand gestures into mouse actions, demonstrating real-time tracking, control logic, and practical human-computer interaction design.",
    image: "/projects/project-2.png",
  },
  {
    title: "Intelligent Voice Assistant",
    description:
      "A Python-based assistant that responds to voice commands, automates common tasks, and showcases applied NLP, speech interaction, and systems integration.",
    image: "/projects/project-3.png",
  },
] as const;

export const WORDPRESS_PROJECTS = [
  {
    title: "WordPress Business Website",
    description:
      "Designed and delivered a responsive business website with reusable sections, cleaner information flow, and easy content updates for the client team.",
    image: "/wordpress/wordpress-business.svg",
  },
  {
    title: "WordPress Landing Page",
    description:
      "Built a focused landing page with a clear conversion path, mobile-friendly layout, and editable content blocks for campaigns and promotions.",
    image: "/wordpress/wordpress-landing.svg",
  },
  {
    title: "WordPress Portfolio and Blog",
    description:
      "Created a maintainable portfolio and blog setup with organized navigation, content publishing support, and a layout tailored for personal branding.",
    image: "/wordpress/wordpress-portfolio-blog.svg",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Contact",
    data: [
      {
        name: "Email",
        icon: FiMail,
        link: `mailto:${PERSONAL_INFO.email}`,
      },
      {
        name: "Phone",
        icon: FiMail,
        link: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`,
      },
      {
        name: "Location",
        icon: FiMail,
        link: "https://www.google.com/maps/search/Vijayawada",
      },
    ],
  },
  {
    title: "Profiles",
    data: [
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: PERSONAL_INFO.linkedin,
      },
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: PERSONAL_INFO.github,
      },
    ],
  },
  {
    title: "Explore",
    data: [
      {
        name: "About me",
        icon: null,
        link: "#about-me",
      },
      {
        name: "Skills",
        icon: null,
        link: "#skills",
      },
      {
        name: "Projects",
        icon: null,
        link: "#projects",
      },
      {
        name: "WordPress",
        icon: null,
        link: "#wordpress",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
  {
    title: "WordPress",
    link: "#wordpress",
  },
] as const;

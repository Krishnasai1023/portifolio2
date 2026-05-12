"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { PERSONAL_INFO } from "@/constants";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

const highlights = [
  {
    label: "Education",
    value: PERSONAL_INFO.education,
  },
  {
    label: "Academic record",
    value: `GPA ${PERSONAL_INFO.gpa}`,
  },
  {
    label: "Core stack",
    value: "MERN, Django, Spring Boot, Python, SQL",
  },
  {
    label: "Focus areas",
    value: "ML, Deep Learning, Power BI, Computer Vision",
  },
];

export const About = () => {
  return (
    <section id="about-me" className="px-6 py-8 md:px-10 lg:px-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl md:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div variants={slideInFromTop} className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.95]">
              <span className="Welcome-text text-[13px]">Professional Summary</span>
            </motion.div>

            <motion.h2
              variants={slideInFromLeft(0.3)}
              className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl"
            >
              {PERSONAL_INFO.fullName}
            </motion.h2>

            <motion.p
              variants={slideInFromLeft(0.45)}
              className="mt-6 max-w-3xl text-base leading-8 text-gray-300 md:text-lg"
            >
              {PERSONAL_INFO.summary} I am currently pursuing my B.Tech in Computer Science and Engineering at KLEF Deemed To Be University, graduating in {PERSONAL_INFO.graduation} with a GPA of {PERSONAL_INFO.gpa}.
            </motion.p>

            <motion.p
              variants={slideInFromLeft(0.6)}
              className="mt-4 max-w-3xl text-base leading-8 text-gray-300"
            >
              Recent work includes an AI-driven online proctoring system built at Prasunet Company using YOLOv8, MediaPipe, and Flask, along with a hand gesture controlled mouse and an intelligent voice assistant that translate research concepts into practical tools.
            </motion.p>

            <motion.div
              variants={slideInFromLeft(0.75)}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                href={`mailto:${PERSONAL_INFO.email}`}
                className="button-primary rounded-full px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02]"
              >
                Email me
              </Link>
              <Link
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                LinkedIn profile
              </Link>
            </motion.div>
          </div>

          <motion.div
            variants={slideInFromRight(0.35)}
            className="grid gap-4 sm:grid-cols-2"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-[#050114]/70 p-5 shadow-lg shadow-black/10"
              >
                <div className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">
                  {item.label}
                </div>
                <div className="mt-3 text-base leading-7 text-gray-200">
                  {item.value}
                </div>
              </div>
            ))}

            <div className="sm:col-span-2 rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-5">
              <div className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">
                Contact
              </div>
              <div className="mt-3 grid gap-2 text-sm text-gray-200 md:grid-cols-2">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-cyan-200">
                  {PERSONAL_INFO.email}
                </a>
                <a href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`} className="hover:text-cyan-200">
                  {PERSONAL_INFO.phone}
                </a>
                <span>{PERSONAL_INFO.location}</span>
                <span>GitHub: Krishnasai1023</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
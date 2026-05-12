"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { PERSONAL_INFO } from "@/constants";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-6 pt-36 md:px-10 lg:flex-row lg:px-20"
    >
      <div className="h-full w-full flex flex-col gap-6 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.95]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">{PERSONAL_INFO.title} Portfolio</h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 text-4xl font-semibold tracking-tight text-white md:text-6xl max-w-[720px]"
        >
          <span>
            {PERSONAL_INFO.headline}
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="max-w-[720px] text-base leading-8 text-gray-300 md:text-lg"
        >
          {PERSONAL_INFO.summary} I am currently pursuing my B.Tech in Computer
          Science and Engineering at KLEF Deemed To Be University, graduating
          in {PERSONAL_INFO.graduation} with a GPA of {PERSONAL_INFO.gpa}.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap gap-3 pt-2"
        >
          <Link
            href="#projects"
            className="button-primary rounded-full px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02]"
          >
            View selected work
          </Link>
          <Link
            href={`mailto:${PERSONAL_INFO.email}`}
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            Contact me
          </Link>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(1.15)}
          className="flex flex-wrap gap-3 pt-3 text-sm text-gray-300"
        >
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
            {PERSONAL_INFO.education}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
            {PERSONAL_INFO.location}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
            MERN, Django, Spring Boot
          </span>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={650}
          width={650}
          priority
          draggable={false}
          className="select-none drop-shadow-[0_24px_80px_rgba(76,29,149,0.35)]"
        />
      </motion.div>
    </motion.div>
  );
};

"use client";
import { MultiWriteTextEffect } from "./MutiWriteTxtEffect";
import { ArrowDownRight, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { links } from "@/data/data";
import { RESUME_URL } from "@/constants";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import cartoonAvatar from "@/assets/cartoon-avatar.jpg";
import { motion, stagger, Variants } from "motion/react";
import {
  REVEAL_EASE,
  REVEAL_VIEWPORT,
  REVEAL_Y,
  revealTransition,
} from "./Reveal";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: stagger(0.12),
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: revealTransition(),
  },
};

// Converts Next.js `getImageProps` srcSet ("url 1x, url 2x") into a CSS `image-set(...)`
// so the morphing avatar `<div>` uses Next-optimized responsive background images.
function getBackgroundImage(srcSet = "") {
  const imageSet = srcSet
    .split(", ")
    .map((str) => {
      const [url, dpi] = str.split(" ");
      return `url("${url}") ${dpi}`;
    })
    .join(", ");
  return `image-set(${imageSet})`;
}

export default function HeroSec() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={REVEAL_VIEWPORT}
      className="mx-auto mt-6 flex max-w-6xl flex-col-reverse items-center justify-between gap-10 px-6 lg:mt-10 lg:flex-row lg:gap-12"
    >
      <div className="grid flex-1 gap-5">
        <motion.div variants={itemVariants} className="flex">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-3.5 py-1.5 backdrop-blur-sm">
            <span className="size-2 animate-pulse rounded-full bg-[var(--status-available)] shadow-[0_0_10px_var(--status-available-glow)]" />
            <span className="font-mono text-xs font-medium tracking-wide text-[var(--status-live-text)]">
              Available for work
            </span>
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
        >
          Engineering production-grade{" "}
          <span className="gradient-text">web apps &amp; systems.</span>
          <span className="sr-only"> — Divyansh Soni</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="flex items-center font-mono text-lg font-medium text-[var(--text-secondary)] sm:text-xl"
        >
          <span
            className="mr-2.5 select-none text-[var(--accent-primary)]"
            aria-hidden="true"
          >
            ~/role &gt;
          </span>
          <MultiWriteTextEffect
            texts={[
              "Full-Stack Engineer",
              "Typescript Devloper",
              "React & Node.js Devloper",
              "API & Backend Builder",
              "Tech Enthusiast",
            ]}
          />
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="max-w-[600px] text-[1.05rem] leading-relaxed text-[var(--text-secondary)]"
        >
          I&apos;m{" "}
          <strong className="font-semibold text-[var(--text-primary)]">
            Divyansh Soni
          </strong>
          , a full-stack engineer building end-to-end web applications—from
          responsive React interfaces and admin dashboards with authentication
          and data workflows to real-time backends—combining TypeScript,
          Node.js, and SQL with modern AI-assisted coding workflows to ship
          faster and cleaner.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-2 flex w-full flex-wrap items-center gap-3.5"
        >
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Resume"
            className="btn-primary"
          >
            <DownloadSimple size={20} weight="bold" />
            Resume
          </a>

          <Link
            href={{ pathname: "/", hash: "portfolia" }}
            className="btn-secondary"
          >
            View Projects
            <ArrowDownRight size={18} />
          </Link>

          <div className="flex items-center gap-2.5 sm:ml-2">
            {links.map((v, i) => (
              <a
                key={i}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"My " + v.label + " link"}
                href={v.href}
                className="social-icon-btn"
                title={v.label}
              >
                <v.Icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Animated Visual Image */}
      <AnimtedHeroImage />
    </motion.section>
  );
}

function AnimtedHeroImage() {
  const {
    props: { srcSet },
  } = getImageProps({
    src: cartoonAvatar,
    width: 300,
    height: 300,
    priority: true,
    alt: "",
  });
  const backgroundImage = getBackgroundImage(srcSet);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: -4, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      transition={{ duration: 0.7, ease: REVEAL_EASE }}
      viewport={REVEAL_VIEWPORT}
      className="relative grid size-[270px] shrink-0 place-items-center md:size-[310px] lg:size-[330px]"
    >
      {/* For SEO PURPOSE */}
      <Image
        src={cartoonAvatar}
        alt="Divyansh Soni, full-stack web developer"
        width={300}
        height={300}
        className="sr-only"
      />
      <div className="hero-avatar-glow" aria-hidden="true" />
      <div className="box grid size-[260px] place-items-center md:size-[300px]">
        <div className="spin-container size-[240px] md:size-[280px]">
          <div className="shape size-[240px] md:size-[280px]">
            <div
              className="bd"
              style={{
                backgroundImage,
              }}
            ></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

"use client";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { TProject } from "@/types/types";
import ProjectCard from "./ProjectCard";
import Reveal, {
  REVEAL_VIEWPORT,
  REVEAL_Y,
  revealTransition,
} from "./Reveal";

export default function ProjectsSec({ projects }: { projects: TProject[] }) {
  return (
    <section
      id="portfolia"
      aria-labelledby="projects-section-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-8"
    >
      <Reveal className="flex flex-col items-center gap-3 text-center">
        <span className="section-kicker">{"// Selected Work"}</span>
        <h2
          id="projects-section-heading"
          className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="max-w-xl text-base text-[var(--text-secondary)]">
          A curated showcase of web apps, developer tools, and production
          systems I&apos;ve built.
        </p>
      </Reveal>

      <ul
        aria-label="Project list"
        className="m-0 mt-10 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((e, idx) => (
          <motion.li
            initial={{ opacity: 0, y: REVEAL_Y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={revealTransition(Math.min(idx * 0.08, 0.32))}
            key={e.slug}
            className="list-none"
          >
            <ProjectCard
              project={{
                title: e.title,
                description: e.discription,
                slug: e.slug,
                image: e.images[0],
                tags: e.techStack,
                liveURL: e.liveURL,
                githubURL: e.githubURL,
              }}
              compactTags
              ctaLabel="Details"
              descriptionClamp="line-clamp-2"
              headingLevel="h3"
            />
          </motion.li>
        ))}
      </ul>

      <Reveal delay={0.12} className="mt-10 flex justify-center">
        <Link href="/projects" className="btn-secondary">
          View All Projects
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}

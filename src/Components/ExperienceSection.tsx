"use client";
import { experiences } from "@/data/expirences";
import {
  ArrowUpRight,
  CalendarBlank,
  MapPin,
} from "@phosphor-icons/react/dist/ssr";
import { motion } from "motion/react";
import Reveal, {
  REVEAL_VIEWPORT,
  REVEAL_Y,
  revealTransition,
} from "./Reveal";

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full scroll-mt-20 px-6 py-14">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal className="mb-12 flex flex-col items-center gap-3 text-center">
          <span className="section-kicker">{"// Career"}</span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="max-w-xl text-base text-[var(--text-secondary)]">
            My professional journey building enterprise and full-stack software.
          </p>
        </Reveal>

        {/* Experience Timeline */}
        <div className="relative grid gap-6 md:pl-10">
          {/* Vertical glowing timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3.5 top-2 hidden w-0.5 rounded-full bg-[linear-gradient(180deg,var(--accent-primary),var(--accent-secondary),transparent)] md:block"
          />

          {experiences.map((experience, idx) => (
            <motion.div
              initial={{ opacity: 0, y: REVEAL_Y }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={revealTransition(Math.min(idx * 0.08, 0.32))}
              key={idx}
              className="surface-card surface-card-interactive group relative p-6 sm:p-7"
            >
              {/* Timeline dot */}
              <div
                aria-hidden="true"
                className="absolute -left-[34px] top-8 hidden size-4 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)] shadow-[0_0_14px_var(--accent-primary)] transition-transform duration-300 group-hover:scale-125 md:block"
              />

              {/* Content */}
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {experience.title}
                    </h3>
                    {experience.company && (
                      <p className="mt-1 text-base font-medium">
                        <a
                          href={experience.companyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-secondary)] hover:underline"
                        >
                          {experience.company}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      </p>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-pill)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                    <CalendarBlank size={14} aria-hidden="true" />
                    {experience.duration}
                  </span>
                </div>

                {/* Location */}
                {experience.location && (
                  <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <MapPin
                      size={16}
                      className="text-[var(--accent-secondary)]"
                      aria-hidden="true"
                    />
                    <span>{experience.location}</span>
                  </div>
                )}

                {/* Description */}
                {experience.description && (
                  <p className="whitespace-pre-line text-[0.96rem] leading-relaxed text-[var(--text-secondary)]">
                    {experience.description.trim()}
                  </p>
                )}

                {/* Skills */}
                {experience.skills && experience.skills.length > 0 && (
                  <div className="pt-1">
                    <p className="sr-only">Skills used:</p>
                    <div className="flex flex-wrap gap-2">
                      {experience.skills.map((skill, skillIndex) => (
                        <a
                          href={skill.link}
                          key={skillIndex}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={skill.hint}
                          className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--border-accent)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--accent-primary)]"
                        >
                          {skill.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { skills } from "@/data/data";
import { motion } from "motion/react";
import Reveal, {
  REVEAL_VIEWPORT,
  REVEAL_Y,
  revealTransition,
} from "./Reveal";

const categoryAccents = [
  "var(--accent-primary)",
  "var(--accent-secondary)",
  "var(--accent-tertiary)",
  "var(--status-available)",
];

export default function SkillsSec() {
  return (
    <section id="skills" className="w-full scroll-mt-20 px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col items-center gap-3 text-center">
          <span className="section-kicker">{"// Tech Stack"}</span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h2>
          <p className="max-w-xl text-base text-[var(--text-secondary)]">
            A comprehensive overview of the languages, frameworks, and tools I
            use to ship full-stack software.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skills.map((categoryGroup, idx) => {
            const accent = categoryAccents[idx % categoryAccents.length];

            return (
              <motion.div
                initial={{ opacity: 0, y: REVEAL_Y }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={revealTransition(Math.min(idx * 0.08, 0.32))}
                key={categoryGroup.category}
                className="surface-card surface-card-interactive flex flex-col p-6"
              >
                <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="size-2.5 rounded-full"
                      style={{
                        backgroundColor: accent,
                        boxShadow: `0 0 12px ${accent}`,
                      }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {categoryGroup.category}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {categoryGroup.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {categoryGroup.skills.map((skill) => (
                    <div key={skill.label} className="tech-pill">
                      {skill.Icon && (
                        <span className="flex shrink-0 items-center">
                          <skill.Icon size={18} />
                        </span>
                      )}
                      <span>{skill.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

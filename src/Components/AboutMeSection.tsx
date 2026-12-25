import Link from "next/link";
import { ArrowRight, Code } from "@phosphor-icons/react/dist/ssr";

export default function AboutMeSection() {
  return (
    <section className="mb-24 mt-8 px-6 pt-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col items-start gap-3">
          <span className="section-kicker">{"// Who I Am"}</span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            About <span className="gradient-text">Me</span>
          </h1>
        </div>

        <div className="surface-card space-y-5 p-6 text-[1.02rem] leading-relaxed text-[var(--text-secondary)] sm:p-9">
          <p>
            I&apos;m{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              Divyansh Soni
            </strong>{" "}
            — an India-based full-stack web developer. I build web apps and
            websites with expertise in React, Next.js, Tailwind CSS, TypeScript,
            Node.js, and SQL/NoSQL databases. My journey in web development
            started out of pure curiosity about how computer applications work.
          </p>
          <p>
            I focus on crafting user-friendly, visually appealing, accessible,
            and responsive web applications. As a tech enthusiast, I enjoy
            exploring new tools, understanding system internals, and leveling up
            my engineering craft.
          </p>
          <p>
            I continuously sharpen my skills through MDN documentation, official
            library docs, courses, and hands-on building — alongside modern
            AI-assisted engineering workflows to ship cleaner, more reliable
            software faster.
          </p>

          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              href={{ pathname: "/", hash: "skills" }}
              className="btn-primary"
            >
              <Code size={18} weight="bold" aria-hidden="true" />
              Explore My Skills
            </Link>
            <Link href="/projects" className="btn-secondary">
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

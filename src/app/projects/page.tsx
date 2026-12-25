import { SITE_LIVE_URL } from "@/constants";
import { pageOpenGraph, pageTwitter } from "@/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { getMdxProjects } from "@/lib/projects";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import ProjectCard from "@/Components/ProjectCard";

const title = "My Projects";
const description =
  "Explore personal and professional projects by Divyansh Soni, including web apps, desktop software, and full-stack development.";
const url = `${SITE_LIVE_URL}/projects`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: pageOpenGraph({ title, description, url }),
  twitter: pageTwitter({ title, description }),
};

export default async function ProjectsPage() {
  const projects = await getMdxProjects();
  return (
    <section className="mx-auto mb-24 mt-8 max-w-5xl px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 flex flex-col items-start gap-3">
        <span className="section-kicker">{"// Archive"}</span>
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          My <span className="gradient-text">Projects</span>
        </h1>
        <p className="max-w-xl text-base text-[var(--text-secondary)]">
          Personal and professional projects I have worked on across web and
          desktop platforms.
        </p>
      </div>

      <ul className="mt-10 grid list-none gap-6 p-0 sm:grid-cols-2">
        {projects.map(({ slug, meta }) => (
          <li key={slug}>
            <ProjectCard
              project={{
                title: meta.title,
                description: meta.shortDescription ?? "",
                slug,
                image: meta.coverImage,
                tags: meta.tags,
                liveURL: meta.liveURL,
                githubURL: meta.githubURL,
              }}
              compactTags={false}
              ctaLabel="Read more"
              descriptionClamp="line-clamp-3"
              imageSizes="(max-width: 640px) 100vw, 480px"
              headingLevel="h2"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

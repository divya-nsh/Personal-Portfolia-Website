import {
  ArrowRight,
  ArrowSquareOut,
  GithubLogo,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

export type ProjectCardData = {
  title: string;
  description: string;
  slug: string;
  image?: string;
  tags: string[];
  liveURL?: string;
  githubURL?: string;
};

type ProjectCardProps = {
  project: ProjectCardData;
  /** Caps tags to a single line on compact 3-column grids; false renders all tags. */
  compactTags?: boolean;
  ctaLabel?: string;
  descriptionClamp?: "line-clamp-2" | "line-clamp-3";
  imageSizes?: string;
  headingLevel?: "h2" | "h3";
};

function getVisibleTagCount(tags: string[], compactTags: boolean): number {
  if (!compactTags) return tags.length;
  // Drop from 3 to 2 visible tags when long labels would wrap +N onto a second line.
  const firstThreeChars = tags.slice(0, 3).join("").length;
  return firstThreeChars > 24 && tags.length > 2 ? 2 : 3;
}

export default function ProjectCard({
  project,
  compactTags = false,
  ctaLabel = "Details",
  descriptionClamp = "line-clamp-2",
  imageSizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px",
  headingLevel = "h3",
}: ProjectCardProps) {
  const Heading = headingLevel;
  const visibleCount = getVisibleTagCount(project.tags, compactTags);
  const hiddenCount = project.tags.length - visibleCount;

  return (
    <article className="surface-card-project surface-card-interactive group flex h-full flex-col overflow-hidden">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Open ${project.title} project details`}
        className="relative block aspect-video overflow-hidden border-b border-[var(--border-card)] bg-transparent"
      >
        <Image
          fill
          sizes={imageSizes}
          alt={`${project.title} preview`}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          src={project.image || "https://placehold.co/300"}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Heading className="font-display truncate text-xl font-semibold text-[var(--text-primary)]">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-200 hover:text-[var(--accent-primary)]"
          >
            {project.title}
          </Link>
        </Heading>

        <p
          className={`mt-2 ${descriptionClamp} text-sm leading-relaxed text-[var(--text-secondary)]`}
        >
          {project.description}
        </p>

        {!!project.tags.length && (
          <ul
            className="mb-4 mt-4 flex flex-wrap items-center gap-1.5"
            aria-label={`${project.title} tech stack`}
          >
            {project.tags.slice(0, visibleCount).map((tag) => (
              <li key={tag} className="tech-tag">
                {tag}
              </li>
            ))}
            {hiddenCount > 0 && (
              <li>
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View all technologies used in ${project.title}`}
                  className="inline-flex items-center whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
                >
                  +{hiddenCount}
                </Link>
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex items-center gap-2">
            {project.liveURL && (
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--status-live-text)] transition-all hover:brightness-110"
                href={project.liveURL.trim()}
                aria-label={`Open live demo for ${project.title}`}
              >
                Live <ArrowSquareOut aria-hidden="true" size={14} />
              </a>
            )}
            {project.githubURL && (
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={project.githubURL.trim()}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
                aria-label={`Open source code for ${project.title}`}
              >
                Code <GithubLogo aria-hidden="true" size={14} />
              </a>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] transition-transform duration-200 hover:translate-x-0.5"
          >
            {ctaLabel} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

import {
  ArrowLeft,
  ArrowSquareOut,
  GithubLogo,
} from "@phosphor-icons/react/dist/ssr";
import JsonLd from "@/Components/JsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMdxProject, getProjectSlugs } from "@/lib/projects";
import {
  projectNode,
  breadcrumbNode,
  schemaGraph,
  pageOpenGraph,
  pageTwitter,
  toMetaDescription,
  DEFAULT_OG_IMAGE,
} from "@/seo";
import { SITE_LIVE_URL } from "@/constants";

type Props = PageProps<"/projects/[slug]">;

export async function generateStaticParams() {
  return (await getProjectSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getMdxProject(slug);
  if (!project) notFound();
  const { meta } = project;
  const description = toMetaDescription(meta.shortDescription ?? meta.title);
  const image = meta.coverImage ?? DEFAULT_OG_IMAGE;

  return {
    title: meta.title,
    description,
    keywords: [...meta.tags],
    alternates: { canonical: `${SITE_LIVE_URL}/projects/${slug}` },
    openGraph: pageOpenGraph({
      title: meta.title,
      description,
      image,
      url: `${SITE_LIVE_URL}/projects/${slug}`,
      imageAlt: `${meta.title} — project screenshot`,
    }),
    twitter: pageTwitter({
      title: meta.title,
      description,
      image,
      imageAlt: `${meta.title} — project screenshot`,
    }),
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = await getMdxProject(slug);
  if (!project) notFound();
  const { default: Content, meta } = project;

  const schemaProject = {
    slug,
    title: meta.title,
    discription: meta.shortDescription,
    techStack: meta.tags,
    images: meta.coverImage ? [meta.coverImage] : [],
    githubURL: meta.githubURL,
    liveURL: meta.liveURL,
  };

  return (
    <article className="mx-auto mb-24 mt-8 grid max-w-4xl px-6">
      <JsonLd
        data={schemaGraph(
          projectNode(schemaProject),
          breadcrumbNode(schemaProject),
        )}
      />
      <nav aria-label="Back navigation">
        <Link
          href="/projects"
          className="inline-flex w-max items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft aria-hidden="true" size={16} /> Back to projects
        </Link>
      </nav>

      <header className="mt-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {meta.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {meta.liveURL && (
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--status-live-border)] bg-[var(--status-live-bg)] px-3.5 py-1.5 text-sm font-semibold text-[var(--status-live-text)] transition-all hover:brightness-110"
              href={meta.liveURL.trim()}
              aria-label={`Open live demo for ${meta.title} in a new tab`}
            >
              Live Demo <ArrowSquareOut aria-hidden="true" size={16} />
            </a>
          )}
          {meta.githubURL && (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={meta.githubURL.trim()}
              className="btn-secondary !py-1.5 !text-sm"
              aria-label={`Open source code for ${meta.title} in a new tab`}
            >
              Source Code <GithubLogo aria-hidden="true" size={17} />
            </a>
          )}
        </div>

        {!!meta.tags.length && (
          <section
            aria-labelledby="project-tech-stack-heading"
            className="mt-6"
          >
            <h2 id="project-tech-stack-heading" className="sr-only">
              Tech stack
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Tech Stack:
              </span>
              <ul
                className="m-0 flex list-none flex-wrap gap-2 p-0"
                aria-label={`${meta.title} tech stack`}
              >
                {meta.tags.map((v) => (
                  <li key={v} className="tech-tag">
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </header>

      <div className="mt-5 space-y-1 border-t border-[var(--border-default)] pt-5">
        <Content />
      </div>
    </article>
  );
}

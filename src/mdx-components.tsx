import Image from "next/image";
import { Children, isValidElement, type ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";

function Heading(props: ComponentProps<"h2">) {
  return (
    <h2
      className={
        props.children === "Screenshots"
          ? "sr-only"
          : "font-display mb-2 mt-8 text-2xl font-semibold text-[var(--text-primary)] first:mt-0"
      }
      {...props}
    />
  );
}

function Screenshot({ src, alt }: ComponentProps<"img">) {
  return typeof src === "string" ? (
    <Image
      src={src}
      alt={alt ?? ""}
      loading="lazy"
      width={900}
      height={500}
      sizes="(max-width: 900px) 100vw, 900px"
      className="mx-auto mt-6 max-h-[520px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] object-contain shadow-[var(--shadow-card)]"
    />
  ) : null;
}

function Paragraph({ children, ...props }: ComponentProps<"p">) {
  const nodes = Children.toArray(children);
  if (
    nodes.length === 1 &&
    isValidElement(nodes[0]) &&
    nodes[0].type === Screenshot
  ) {
    return <>{children}</>;
  }
  return (
    <p
      className="mt-3 leading-relaxed tracking-wide text-[var(--text-secondary)] first:mt-0"
      {...props}
    >
      {children}
    </p>
  );
}

const components: MDXComponents = {
  h1: (props) => (
    <h1
      className="font-display text-4xl font-bold text-[var(--text-primary)]"
      {...props}
    />
  ),
  h4: (props) => (
    <h4
      className="font-display mt-5 text-xl font-semibold text-[var(--text-primary)]"
      {...props}
    />
  ),
  h5: (props) => (
    <h5
      className="font-display mt-4 text-lg font-semibold text-[var(--text-primary)]"
      {...props}
    />
  ),
  h6: (props) => (
    <h6
      className="font-display mt-4 text-base font-semibold text-[var(--text-primary)]"
      {...props}
    />
  ),
  h2: Heading,
  h3: (props) => (
    <h3
      className="font-display mt-6 text-lg font-semibold text-[var(--text-primary)]"
      {...props}
    />
  ),
  p: Paragraph,
  ul: (props) => (
    <ul
      className="mt-3 grid list-disc gap-2.5 pl-6 marker:text-[var(--accent-primary)]"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="mt-3 grid list-decimal gap-2.5 pl-6 marker:text-[var(--accent-primary)]"
      {...props}
    />
  ),
  li: (props) => (
    <li className="leading-relaxed text-[var(--text-secondary)]" {...props} />
  ),
  a: (props) => (
    <a
      className="text-[var(--accent-primary)] underline decoration-[var(--border-accent)] underline-offset-4 transition-colors hover:text-[var(--accent-secondary)]"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-code)] px-1.5 py-0.5 font-mono text-sm text-[var(--accent-primary)]"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-5 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-4 font-mono text-sm text-[var(--text-primary)]"
      {...props}
    />
  ),
  img: Screenshot,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

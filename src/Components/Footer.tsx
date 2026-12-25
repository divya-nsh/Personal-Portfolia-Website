import {
  Envelope,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { icons } from "@/Components/icons";

const links = [
  { label: "Github", Icon: GithubLogo, href: "https://github.com/divya-nsh" },
  { label: "Twitter", Icon: XLogo, href: "https://x.com/divyansh_soni_0" },
  {
    label: "LinkedIn",
    Icon: LinkedinLogo,
    href: "https://www.linkedin.com/in/divyansh-soni-4a5810257/",
  },
  { label: "Email", Icon: Envelope, href: "mailto:divyanshsoni279@gmail.com" },
  {
    label: "LeetCode",
    Icon: icons.Leetcode,
    href: "https://leetcode.com/u/divyanshsoni279/",
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-transparent pb-8 pt-10 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--border-accent),transparent)]"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {links.map((v, i) => (
            <a
              key={i}
              target={v.href.startsWith("http") ? "_blank" : undefined}
              rel={
                v.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={"My " + v.label + " link"}
              href={v.href}
              className="social-icon-btn"
              title={v.label}
            >
              <v.Icon size={20} />
            </a>
          ))}
        </div>

        <nav aria-label="Footer" className="flex items-center gap-5 text-sm">
          <Link
            href="/"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            Home
          </Link>
          <span className="text-[var(--border-default)]" aria-hidden="true">
            •
          </span>
          <Link
            href="/about"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            About
          </Link>
          <span className="text-[var(--border-default)]" aria-hidden="true">
            •
          </span>
          <Link
            href="/projects"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            Projects
          </Link>
        </nav>

        <p className="text-center text-xs tracking-wide text-[var(--text-muted)]">
          © {`${new Date().getFullYear()} `} Divyansh Soni. Built with Next.js
          &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
}

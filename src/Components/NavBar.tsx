"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Skills", href: { pathname: "/", hash: "skills" } },
  { label: "Projects", href: { pathname: "/", hash: "portfolia" } },
  {
    label: "Experience",
    href: { pathname: "/", hash: "experience" },
  },
] as const;

export default function NavBar() {
  const pathname = usePathname();

  function isItemActive(label: string) {
    if (label === "About") return pathname === "/about";
    if (label === "Projects") return pathname.startsWith("/projects");
    return false;
  }

  return (
    <header className="relative z-20 border-b border-[var(--border-subtle)] bg-transparent">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-lg font-semibold text-[var(--text-primary)]"
        >
          <span className="flex size-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 transition-colors duration-200 group-hover:border-[var(--border-card-hover)]">
            <Image src={logo} alt="DS" className="h-auto w-6 object-contain" />
          </span>
          <span className="font-display hidden text-base tracking-tight sm:inline">
            Divyansh
            <span className="text-[var(--accent-primary)]">.dev</span>
          </span>
        </Link>

        <ul className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const active = isItemActive(item.label);
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b px-2 py-1.5 text-sm font-medium transition-colors duration-200 sm:px-3 ${
                    active
                      ? "border-[var(--accent-primary)]/55 text-[var(--text-primary)]"
                      : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

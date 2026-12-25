"use client";
import { ArrowUp } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      type="button"
      style={{
        opacity: showButton ? 1 : 0,
        visibility: showButton ? "visible" : "hidden",
        transform: `scale(${showButton ? 1 : 0.75})`,
      }}
      title="Scroll To Top"
      aria-label="Scroll To Top"
      className="fixed bottom-6 right-6 z-30 flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-glass)] text-[var(--text-primary)] shadow-[var(--shadow-card)] backdrop-blur-md transition-all duration-300 hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)] hover:shadow-[var(--shadow-card-hover)] active:scale-95"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <ArrowUp size={18} weight="bold" />
    </button>
  );
}

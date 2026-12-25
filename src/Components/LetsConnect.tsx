import CopyEmailButton from "@/Components/CopyEmailButton";
import Reveal from "@/Components/Reveal";
import { CONTACT_EMAIL, RESUME_URL } from "@/constants";
import { ArrowUpRight, FileText } from "@phosphor-icons/react/dist/ssr";

export default function LetsConnect() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="relative mx-auto mb-16 max-w-6xl overflow-hidden bg-transparent px-6 py-10 text-center"
    >
      {/* Edge-less ambient glow that blends seamlessly into the black canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_50%_50%,rgba(56,189,248,0.08),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="mx-auto mb-10 h-px w-full max-w-2xl bg-[var(--gradient-divider)]"
      />
      <Reveal>
        <span className="section-kicker">{"// Let's Connect"}</span>
        <h2
          id="contact-cta-heading"
          className="font-display mx-auto mt-4 max-w-2xl text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          Open to full-time roles &amp;{" "}
          <span className="gradient-text">engineering collaborations.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
          Looking for a full-stack engineer who ships reliable software from UI
          to database? Reach out directly to discuss an opportunity or project.
        </p>
      </Reveal>

      <Reveal
        delay={0.12}
        className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
      >
        <CopyEmailButton email={CONTACT_EMAIL} />
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <FileText size={18} aria-hidden="true" />
          View Resume
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
}

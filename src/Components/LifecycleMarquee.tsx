import Reveal from "./Reveal";

const LIFECYCLE_STEPS = [
  "Think",
  "Design",
  "Develop",
  "Test",
  "Refactor",
  "Ship",
  "Learn",
  "Iterate",
] as const;

export default function LifecycleMarquee() {
  return (
    <Reveal className="mx-auto max-w-6xl px-6">
      <div
        aria-label="Development lifecycle"
        className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-white/[0.015] py-3.5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="animate-marquee-rtl flex w-max">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {LIFECYCLE_STEPS.map((step) => (
                <span
                  key={`${copyIdx}-${step}`}
                  className="inline-flex items-center gap-8"
                >
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--text-secondary)] sm:text-sm">
                    {step}
                  </span>
                  <span
                    aria-hidden="true"
                    className="bg-[var(--accent-primary)]/60 size-1.5 rounded-full"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

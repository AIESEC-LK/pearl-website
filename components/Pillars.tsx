import { pillars } from "@/lib/content";

/** The three commitments as numbered rows. */
export function Pillars() {
  return (
    <ol className="border-t border-ocean-900/15">
      {pillars.map((pillar, i) => (
        <li key={pillar.title} className="grid gap-3 border-b border-ocean-900/15 py-8 sm:grid-cols-[5.5rem_1fr] sm:gap-6 sm:py-10">
          <span aria-hidden="true" className="numeral text-5xl text-coral-500 sm:text-6xl">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="h-card">{pillar.title}</h3>
            <p className="mt-3 text-lg font-semibold text-ocean-900">{pillar.summary}</p>
            <p className="mt-2 max-w-xl text-ink-soft">{pillar.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

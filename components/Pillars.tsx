import { pillars } from "@/lib/content";

/** The three commitments, side by side on a crimson panel. */
export function Pillars() {
  return (
    <ol className="grid overflow-hidden rounded-3xl bg-linear-to-br from-lotus-600 to-lotus-700 text-white shadow-[0.75rem_0.75rem_0_var(--color-ocean-950)] lg:grid-cols-3">
      {pillars.map((pillar) => (
        <li key={pillar.title} className="border-white/25 p-8 not-first:border-t sm:p-10 lg:not-first:border-t-0 lg:not-first:border-l">
          <h3 className="h-card uppercase">{pillar.title}</h3>
          <p className="mt-4 text-lg font-semibold">{pillar.summary}</p>
          <p className="mt-3 text-white/90">{pillar.detail}</p>
        </li>
      ))}
    </ol>
  );
}

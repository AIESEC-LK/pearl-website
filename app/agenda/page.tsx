import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { RegisterSection } from "@/components/RegisterSection";
import { agenda, event } from "@/lib/content";

export const metadata: Metadata = {
  title: "Agenda",
  description: `The ${event.name} conference programme, day by day.`,
};

export default function Agenda() {
  return (
    <>
      <PageHero title="Agenda" intro="From arrival to the closing gala, one day at a time." />

      <div className="shell py-14">
        {event.agendaIsDraft && (
          <p role="note" className="rounded-2xl border-l-8 border-saffron-300 bg-shell p-5 text-lg">
            <strong>This is a draft programme.</strong> Sessions, their order and the number of days may change. Times
            will be added once confirmed.
          </p>
        )}

        <nav aria-label="Jump to a day" className="mt-8">
          <ul className="flex flex-wrap gap-3">
            {agenda.map((d, i) => (
              <li key={d.day}>
                <a href={`#day-${i + 1}`} className="btn btn-outline">
                  {d.day}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {agenda.map((d, i) => (
          <section
            key={d.day}
            id={`day-${i + 1}`}
            aria-labelledby={`day-${i + 1}-title`}
            className="mt-14 grid gap-6 border-t border-ocean-900/15 pt-10 lg:grid-cols-[1fr_1.8fr]"
          >
            <div>
              <h2 id={`day-${i + 1}-title`} className="text-4xl font-extrabold text-ocean-900">
                {d.day}
              </h2>
              <p className="mt-2 text-xl text-lotus-600">{d.theme}</p>
            </div>
            <ol className="relative border-l-2 border-lagoon-400 pl-8">
              {d.sessions.map((s) => (
                <li key={s.title} className="relative pb-8 last:pb-0">
                  <span aria-hidden="true" className="absolute top-1.5 -left-[2.5rem] size-3.5 rounded-full border-2 border-lagoon-600 bg-pearl" />
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                  <p className="mt-1 text-ink-soft">{s.note}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <RegisterSection />
    </>
  );
}

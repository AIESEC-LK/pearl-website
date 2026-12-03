import type { Metadata } from "next";
import { ClosingBand } from "@/components/ClosingBand";
import { PageHero } from "@/components/PageHero";
import { agenda, event } from "@/lib/content";
import drummer from "@/public/art/drummer.webp";

export const metadata: Metadata = {
  title: "Agenda",
  description: `The ${event.name} conference programme, day by day.`,
};

export default function Agenda() {
  return (
    <>
      <PageHero
        title="The"
        accent="agenda"
        local={{ si: "න්‍යාය පත්‍රය", ta: "நிகழ்ச்சி நிரல்" }}
        intro="From arrival to the closing gala, one day at a time."
        art={{ src: drummer, alt: "A Kandyan drummer playing the geta beraya" }}
      >
        <nav aria-label="Jump to a day">
          <ul className="flex flex-wrap gap-2">
            {agenda.map((d, i) => (
              <li key={d.day}>
                <a href={`#day-${i + 1}`} className="btn btn-outline min-h-11 px-5">
                  {d.day}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="shell section">
        {event.agendaIsDraft && (
          <p role="note" className="mb-16 flex max-w-3xl gap-4 border-l-2 border-saffron-300 pl-5 text-lg text-ink-soft">
            <span>
              <strong className="text-ink">This is a draft programme.</strong> Sessions, their order and the number of
              days may change. Times will be added once confirmed.
            </span>
          </p>
        )}

        <div className="border-t border-ocean-900/15">
          {agenda.map((d, i) => (
            <section
              key={d.day}
              id={`day-${i + 1}`}
              aria-labelledby={`day-${i + 1}-title`}
              className="grid gap-6 border-b border-ocean-900/15 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12"
            >
              <div className="flex items-baseline gap-5 lg:col-span-5 lg:block">
                <p aria-hidden="true" className="numeral text-7xl text-lotus-600 sm:text-8xl lg:text-[8.5rem]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="lg:mt-6">
                  <h2 id={`day-${i + 1}-title`} className="label text-ink-soft">
                    {d.day}
                  </h2>
                  <p className="h-card mt-1 text-ocean-900">{d.theme}</p>
                </div>
              </div>
              <ol className="lg:col-span-7 lg:pt-4">
                {d.sessions.map((s, j) => (
                  <li
                    key={s.title}
                    className="grid gap-1 border-t border-ocean-900/10 py-5 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_1fr] sm:gap-4"
                  >
                    <span aria-hidden="true" className="numeral pt-1 text-sm text-ink-soft">
                      {i + 1}.{j + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold sm:text-3xl">{s.title}</h3>
                      <p className="mt-1.5 text-ink-soft">{s.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>

      <ClosingBand />
    </>
  );
}

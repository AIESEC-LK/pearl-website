import type { Metadata } from "next";
import { IslandExplorer } from "@/components/IslandExplorer";
import { PageHero } from "@/components/PageHero";
import { RegisterSection } from "@/components/RegisterSection";
import { event, guide, travelFacts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Delegate guide",
  description: "Visas, weather, customs and travel basics for visiting Sri Lanka.",
};

export default function DelegateGuide() {
  return (
    <>
      <PageHero title="Delegate guide" intro="What to sort out before you fly to Sri Lanka, and what to expect when you land." />

      <section aria-labelledby="basics-title" className="py-16">
        <div className="shell">
          <h2 id="basics-title" className="h-section">
            Travel basics
          </h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {travelFacts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-lagoon-100 p-6">
                <dt className="text-ink-soft">{f.label}</dt>
                <dd className="mt-1 text-xl font-bold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-2xl text-ink-soft">
            Venue directions and airport transfer details will be added once the venue is announced.
          </p>
        </div>
      </section>

      <section aria-labelledby="prepare-title" className="bg-shell py-16">
        <div className="shell">
          <h2 id="prepare-title" className="h-section">
            Before you travel
          </h2>
          <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            {guide.map((g) => (
              <div key={g.title}>
                <h3 className="text-3xl font-extrabold">{g.title}</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-lotus-600">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href="https://www.eta.gov.lk" className="btn btn-outline mt-10" target="_blank" rel="noopener noreferrer">
            Open the official ETA site
          </a>
        </div>
      </section>

      <section aria-labelledby="explore-title" className="py-16">
        <div className="shell">
          <h2 id="explore-title" className="h-section mb-8">
            Around {event.venue ?? "the island"}
          </h2>
          <IslandExplorer />
        </div>
      </section>

      <RegisterSection />
    </>
  );
}

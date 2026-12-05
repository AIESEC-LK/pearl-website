import type { Metadata } from "next";
import { Arrow } from "@/components/Arrow";
import { ClosingBand } from "@/components/ClosingBand";
import { IslandExplorer } from "@/components/IslandExplorer";
import { MapLink } from "@/components/MapLink";
import { PageHero } from "@/components/PageHero";
import { guide, travelFacts } from "@/lib/content";
import welcome from "@/public/art/welcome.webp";

export const metadata: Metadata = {
  title: "Delegate Guide",
  description: "Visas, weather, customs and travel basics for visiting Sri Lanka.",
};

export default function DelegateGuide() {
  return (
    <>
      <PageHero
        title="Delegate"
        accent="guide"
        local={{ si: "මාර්ගෝපදේශය", ta: "வழிகாட்டி" }}
        intro="What to sort out before you fly to Sri Lanka, and what to expect when you land."
        art={{ src: welcome, alt: "A Sri Lankan woman in a crimson sari, offering betel leaves to welcome guests" }}
      />

      <section aria-labelledby="basics-title" className="section">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="basics-title" className="h-section">
              Travel basics
            </h2>
            <p className="mt-6 max-w-sm text-ink-soft">
              The conference is at Carolina Beach Resort near Chilaw, on the west coast. It is about 45 km north of the airport, roughly 1 to 1.5 hours by road. Airport transfer details will be added here.
            </p>
            <MapLink className="mt-4 text-lg text-ocean-900" />
          </div>
          <dl className="grid border-t border-ocean-900/15 sm:grid-cols-2 lg:col-span-8">
            {travelFacts.map((f) => (
              <div key={f.label} className="border-b border-ocean-900/15 py-6 sm:pr-8 sm:even:pl-8 sm:even:pr-0">
                <dt className="label text-lagoon-600">{f.label}</dt>
                <dd className="mt-2 text-xl font-semibold text-ocean-900">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="prepare-title" className="section bg-shell">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 id="prepare-title" className="h-section lg:col-span-7">
              Before you travel
            </h2>
            <div className="lg:col-span-5">
              <a href="https://www.eta.gov.lk" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                Open the official ETA site
                <Arrow />
              </a>
            </div>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {guide.map((g, i) => (
              <div key={g.title} className="border-t border-ocean-900/15 pt-8">
                <h3 className="flex items-baseline gap-4 text-3xl font-semibold">
                  <span aria-hidden="true" className="numeral text-lg text-coral-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {g.title}
                </h3>
                <ul className="mt-6 space-y-4 pl-9">
                  {g.items.map((item) => (
                    <li key={item} className="relative text-ink-soft before:absolute before:top-[0.7em] before:-left-5 before:h-px before:w-2.5 before:bg-coral-500">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="explore-title" className="section">
        <div className="shell">
          <h2 id="explore-title" className="h-section mb-12 max-w-3xl lg:mb-16">
            Around the island
          </h2>
          <IslandExplorer />
        </div>
      </section>

      <ClosingBand />
    </>
  );
}

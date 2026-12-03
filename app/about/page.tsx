import type { Metadata } from "next";
import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import { ClosingBand } from "@/components/ClosingBand";
import { Highlights } from "@/components/Highlights";
import { PageHero } from "@/components/PageHero";
import { Pillars } from "@/components/Pillars";
import { event, hostUrl } from "@/lib/content";
import dancer from "@/public/art/dancer.webp";
import logo from "@/public/brand/logo-full.png";

export const metadata: Metadata = {
  title: "About",
  description: `What ${event.name} stands for and who is organising it.`,
};

export default function About() {
  return (
    <>
      <PageHero
        title="About"
        accent="Pearl"
        local={{ si: "අප ගැන", ta: "எங்களைப் பற்றி" }}
        intro={`${event.name} is the international AIESEC conference in Sri Lanka: ${event.fullName}, hosted by ${event.host}.`}
        art={{ src: dancer, alt: "A Kandyan ves dancer leaping in silver headdress and white pleated cloth" }}
      />

      <section aria-labelledby="name-title" className="section">
        <div className="shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="name-title" className="h-section">
              Why a pearl
            </h2>
            <div className="lead mt-8 max-w-xl space-y-5 text-ink-soft">
              <p>
                A pearl takes shape slowly, layer upon layer. Good partnerships grow the same way, through trust that
                builds with every exchange.
              </p>
              <p>
                The name also points home. Sri Lanka is known as the Pearl of the Indian Ocean, and the lotus and waves
                around the pearl in our mark come from its waters.
              </p>
            </div>
          </div>
          <div className="bg-shell px-8 py-12 sm:px-14 sm:py-16 lg:col-span-6">
            <Image
              src={logo}
              alt={`${event.name} logo: a pearl resting in a lotus above ocean waves`}
              sizes="(min-width: 1024px) 34rem, 90vw"
              className="mx-auto w-full max-w-md"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="goals-title" className="section bg-shell">
        <div className="shell">
          <h2 id="goals-title" className="h-section mb-12 text-ocean-950">
            Our goals
          </h2>
          <Pillars />
        </div>
      </section>

      <section aria-labelledby="highlights-title" className="section">
        <div className="shell">
          <h2 id="highlights-title" className="h-section mb-12 text-ocean-950">
            Moments to look forward to
          </h2>
          <Highlights />
        </div>
      </section>

      <section aria-labelledby="aiesec-title" className="section bg-shell">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 id="aiesec-title" className="h-section lg:col-span-5">
            About AIESEC
          </h2>
          <div className="lead space-y-5 text-ink-soft lg:col-span-7">
            <p className="font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-tight font-semibold text-ocean-900">
              AIESEC is a global, youth-run organisation founded in 1948.
            </p>
            <p>
              It develops leadership in young people through cross-cultural exchange and volunteering, working towards
              peace and the fulfilment of humankind&apos;s potential.
            </p>
            <p>
              {event.host} is the national entity welcoming delegates to {event.name}.
            </p>
            <a href={hostUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Visit {event.host}
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}

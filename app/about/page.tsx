import type { Metadata } from "next";
import Image from "next/image";
import { ClosingBand } from "@/components/ClosingBand";
import { Highlights } from "@/components/Highlights";
import { PageHero } from "@/components/PageHero";
import { Pillars } from "@/components/Pillars";
import { event } from "@/lib/content";
import flower from "@/public/art/flower.webp";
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
        intro={`${event.name} is an international conference organized by ${event.host} for every AIESECer all around the world. ${event.fullName}, hosted by ${event.host}.`}
        art={{ src: flower, alt: "A pearl resting in an open water lily" }}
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

      {/* Sits above the drifting petals, so nothing crosses the pictures */}
      <section aria-labelledby="highlights-title" className="on-dark relative z-[41] bg-[#020a11] py-16 text-white lg:py-10">
        <div className="shell">
          <h2 id="highlights-title" className="h-section mb-8">
            Moments to <span className="text-saffron-300">look forward to</span>
          </h2>
          <Highlights />
        </div>
      </section>

      <ClosingBand />
    </>
  );
}

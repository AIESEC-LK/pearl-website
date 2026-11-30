import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { RegisterSection } from "@/components/RegisterSection";
import { event, pillars } from "@/lib/content";
import logo from "@/public/brand/logo-full.png";

export const metadata: Metadata = {
  title: "About",
  description: `What ${event.name} stands for and who is organising it.`,
};

export default function About() {
  return (
    <>
      <PageHero title="About PEARL" intro={`${event.fullName}, hosted by ${event.host}.`} />

      <section aria-labelledby="name-title" className="py-20">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 id="name-title" className="h-section">
              Why a pearl
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lg">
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
          <Image
            src={logo}
            alt={`${event.name} logo: a pearl resting in a lotus above ocean waves`}
            sizes="(min-width: 1024px) 32rem, 90vw"
            className="mx-auto w-full max-w-lg"
          />
        </div>
      </section>

      <section aria-labelledby="goals-title" className="bg-shell py-20">
        <div className="shell">
          <h2 id="goals-title" className="h-section">
            Our goals
          </h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="border-t-4 border-lagoon-600 pt-5">
                <h3 className="text-2xl font-extrabold">{pillar.title}</h3>
                <p className="mt-3">{pillar.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="aiesec-title" className="py-20">
        <div className="shell max-w-3xl!">
          <h2 id="aiesec-title" className="h-section">
            About AIESEC
          </h2>
          <div className="mt-6 space-y-4 text-lg">
            <p>
              AIESEC is a global, youth-run organisation founded in 1948. It develops leadership in young people through
              cross-cultural exchange and volunteering, working towards peace and the fulfilment of humankind&apos;s
              potential.
            </p>
            <p>
              {event.host} is the national entity welcoming delegates to {event.name}.
            </p>
          </div>
        </div>
      </section>

      <RegisterSection />
    </>
  );
}

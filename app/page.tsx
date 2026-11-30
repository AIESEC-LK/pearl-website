import Image from "next/image";
import Link from "next/link";
import { IslandExplorer } from "@/components/IslandExplorer";
import { Landscape } from "@/components/Landscape";
import { RegisterButton } from "@/components/RegisterButton";
import { RegisterSection } from "@/components/RegisterSection";
import { SceneArt } from "@/components/SceneArt";
import { event, highlights, pillars } from "@/lib/content";
import emblem from "@/public/brand/emblem.png";
import wordmark from "@/public/brand/wordmark.png";

const pillarTone = {
  lagoon: "bg-lagoon-100 text-lagoon-600",
  lotus: "bg-lotus-100 text-lotus-600",
  tea: "bg-tea-100 text-tea-600",
};

export default function Home() {
  const facts = [
    ["Dates", event.dateLabel ?? "To be announced"],
    ["Venue", event.venue ?? "To be announced"],
    ["Host", event.host],
  ];

  return (
    <>
      <section className="overflow-hidden bg-[linear-gradient(180deg,#fbf9f7_0%,#fdeee8_45%,#ffd2b8_82%,#ffc09f_100%)]">
        <div className="shell relative z-10 grid items-center gap-6 pt-8 lg:grid-cols-[1.1fr_1fr] lg:pt-12">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <h1>
              <Image
                src={wordmark}
                alt={`${event.name} Sri Lanka`}
                sizes="(min-width: 1024px) 36rem, 92vw"
                className="mx-auto w-full max-w-xl lg:mx-0"
                preload
              />
              <span aria-hidden="true" className="mt-3 block font-sans text-2xl font-bold tracking-[0.5em] text-ink sm:text-3xl">
                Sri Lanka
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-display text-xl text-ocean-900 sm:text-2xl lg:mx-0">
              {event.fullName}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <RegisterButton className="btn btn-primary" />
              <Link href="/agenda" className="btn btn-outline">
                View the agenda
              </Link>
            </div>
          </div>

          <div className="pearl-rise order-1 lg:order-2">
            <Image
              src={emblem}
              alt=""
              sizes="(min-width: 1024px) 34rem, 80vw"
              className="pearl-bob mx-auto w-full max-w-[19rem] drop-shadow-[0_24px_40px_rgb(169_31_61/0.18)] sm:max-w-md lg:max-w-none"
              preload
            />
          </div>
        </div>
        <div className="-mt-2 lg:-mt-12">
          <Landscape />
        </div>
      </section>

      <section aria-labelledby="welcome-title" className="on-dark -mt-px bg-ocean-900 pt-12 pb-20 text-white sm:pb-28">
        <div className="shell">
          <dl className="grid border-y border-white/20 sm:grid-cols-3 sm:divide-x sm:divide-white/20">
            {facts.map(([label, value]) => (
              <div key={label} className="flex flex-col py-5 not-last:border-b not-last:border-white/20 sm:px-6 sm:not-last:border-b-0 sm:first:pl-0">
                <dt className="text-white/70">{label}</dt>
                <dd className="font-display text-2xl font-bold text-saffron-300">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <h2 id="welcome-title" className="h-section">
              Meet where the ocean connects us
            </h2>
            <div className="space-y-4 text-lg text-white/85">
              <p>
                Sri Lanka has long been called the Pearl of the Indian Ocean, a meeting point for people travelling
                between shores. In 2027, it brings AIESEC leaders together to do the same.
              </p>
              <p>
                PEARL is built around three commitments: stronger partnerships, faster growth in exchange, and leaders
                who think as a region.
              </p>
              <Link href="/about" className="btn btn-light mt-2">
                About PEARL
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pillars-title" className="py-20 sm:py-28">
        <div className="shell">
          <h2 id="pillars-title" className="h-section max-w-2xl">
            What you will work on
          </h2>
          <ul className="mt-12 grid gap-5">
            {pillars.map((pillar) => (
              <li key={pillar.title} className={`petal grid gap-4 p-8 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12 ${pillarTone[pillar.tone]}`}>
                <h3 className="text-3xl font-extrabold sm:text-4xl">{pillar.title}</h3>
                <div className="text-ink">
                  <p className="text-xl font-bold">{pillar.summary}</p>
                  <p className="mt-2 max-w-xl">{pillar.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="highlights-title" className="bg-shell py-20 sm:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="highlights-title" className="h-section">
                Moments to look forward to
              </h2>
              {event.agendaIsDraft && (
                <p className="mt-3 text-lg text-ink-soft">The programme is still being finalised.</p>
              )}
            </div>
            <Link href="/agenda" className="btn btn-outline">
              View the agenda
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, i) => (
              <li key={item.title} className={i % 2 ? "lg:mt-12" : ""}>
                <SceneArt scene={item.scene} className="aspect-4/5 w-full rounded-t-full rounded-b-3xl" />
                <h3 className="mt-5 text-2xl font-bold">{item.title}</h3>
                <p className="mt-2 text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="island-title" className="py-20 sm:py-28">
        <div className="shell">
          <h2 id="island-title" className="h-section">
            Discover the island
          </h2>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-ink-soft">
            Stay a few days longer. Beaches, misty tea country and ancient cities are all within reach.
          </p>
          <IslandExplorer />
        </div>
      </section>

      <RegisterSection />
    </>
  );
}

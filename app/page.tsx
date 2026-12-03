import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { ClosingBand } from "@/components/ClosingBand";
import { EnterGate } from "@/components/EnterGate";
import { IntroScene } from "@/components/IntroScene";
import { Moonstone } from "@/components/Moonstone";
import { PhotoChapters } from "@/components/PhotoChapters";
import { Pillars } from "@/components/Pillars";
import { RegisterButton } from "@/components/RegisterButton";
import { WordHighlight } from "@/components/WordHighlight";
import { event } from "@/lib/content";
import araliya from "@/public/art/araliya.webp";
import dagoba from "@/public/art/dagoba.webp";
import dancer from "@/public/art/dancer.webp";
import hills from "@/public/art/hills.webp";
import tusker from "@/public/art/tusker.webp";
import logo from "@/public/brand/logo-full.png";

export default function Home() {
  return (
    <>
      <EnterGate>
        <Moonstone className="h-[min(92svh,110vw)] w-auto" />
      </EnterGate>

      <div data-behind-gate>
        <IntroScene />

        {/* What PEARL is, and the one thing to do */}
        <section
          aria-labelledby="hero-title"
          className="relative isolate flex min-h-[max(38rem,calc(100svh-var(--header-h)))] flex-col items-center overflow-hidden"
        >
          <Image src={hills} alt="" sizes="100vw" className="absolute inset-x-0 bottom-20 -z-20 h-[30%] w-full object-cover object-top opacity-30" />
          <div className="absolute inset-x-0 bottom-0 -z-20 h-48 bg-linear-to-t from-ocean-950 from-50% to-transparent" />
          <Image src={araliya} alt="" sizes="(min-width: 768px) 34vw, 60vw" className="absolute top-0 left-0 -z-10 w-[58vw] max-w-[32rem] md:w-[33vw]" />
          <Image src={tusker} alt="A perahera tusker in crimson and gold" sizes="(min-width: 768px) 27vw, 45vw" className="absolute bottom-18 left-[2%] -z-10 w-[42vw] max-w-[25rem] md:bottom-21 md:w-[min(25vw,44svh)]" />
          <Image src={dagoba} alt="A white dagoba with a golden spire" sizes="(min-width: 768px) 25vw, 40vw" className="absolute right-[2%] bottom-18 -z-10 w-[40vw] max-w-[23rem] md:bottom-21 md:w-[min(22vw,42svh)] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" />

          <div className="shell flex flex-col items-center pt-24 text-center md:pt-12">
            <h1 id="hero-title">
              <Image src={logo} alt={`${event.name} Sri Lanka. ${event.fullName}`} sizes="(min-width: 768px) 27rem, 80vw" className="h-auto w-[min(78vw,50svh,27rem)]" />
            </h1>
            <p className="lead mt-6 font-semibold text-ocean-900">The international AIESEC conference in Sri Lanka</p>
            <p className="mt-1 text-ocean-900">
              {event.dateLabel || event.venue
                ? `${event.dateLabel ?? "Dates to be announced"}, ${event.venue ?? "venue to be announced"}`
                : "Dates and venue will be announced soon"}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <RegisterButton className="btn btn-primary btn-lg px-10" />
              <Link href="/agenda" className="btn btn-outline btn-lg bg-pearl">
                See the agenda
              </Link>
            </div>
          </div>
          <p className="mt-auto w-full px-4 pt-72 pb-5 text-center font-display text-[clamp(1.5rem,3.4vw,3.25rem)] leading-none font-bold tracking-[0.08em] text-white uppercase md:pt-10">
            The pearl of the Indian Ocean
          </p>
        </section>

        <section aria-labelledby="meet-title" className="relative isolate overflow-hidden">
          <Moonstone className="absolute top-1/2 -right-60 -z-10 w-[58rem] max-w-none -translate-y-1/2 text-coral-500/20" />
          <div className="shell section grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 id="meet-title" className="h-hero text-ocean-950">
                Where leaders <span className="text-lotus-600">meet</span>
              </h2>
              <p className="lead mt-7 max-w-lg text-ink-soft">
                {event.fullName}. Days of partnership meetings, joint planning and leadership sessions, and evenings
                full of music, dance and food from home.
              </p>
              <Link href="/about" className="btn btn-primary btn-lg mt-8">
                Discover PEARL
                <Arrow />
              </Link>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[38rem]">
              <div className="sun absolute inset-[9%]" />
              <div className="absolute inset-[4%] rounded-full border border-lotus-600/40" />
              <Image src={dancer} alt="A Kandyan dancer leaping in a silver headdress" sizes="(min-width: 1024px) 38rem, 90vw" className="absolute inset-0 size-full object-contain" />
            </div>
          </div>
        </section>

        {/* The reason for the name, lit word by word */}
        <section aria-labelledby="why-title" className="on-dark section relative isolate overflow-hidden bg-ocean-950 text-white">
          <Moonstone className="absolute top-1/2 -right-72 -z-10 w-[60rem] max-w-none -translate-y-1/2 text-white/10" />
          <div className="shell">
            <h2 id="why-title" className="text-3xl font-semibold text-saffron-300">
              Why Sri Lanka
            </h2>
            <WordHighlight
              className="mt-7 max-w-5xl font-display text-[clamp(2.25rem,1.3rem+3.8vw,4.75rem)] leading-[1.02] font-semibold"
              text="Sri Lanka has long been called the *Pearl* *of* *the* *Indian* *Ocean*, a meeting point for people travelling between shores. In 2027 it brings AIESEC leaders together to do the same."
            />
          </div>
        </section>

        <section aria-labelledby="pillars-title" className="pb-28">
          <div aria-hidden="true" className="petal-border rotate-180" />
          <div className="shell pt-20 sm:pt-24">
            <h2 id="pillars-title" className="h-section mb-12 max-w-3xl text-ocean-950">
              Three things you will <span className="text-lotus-600">work on</span>
            </h2>
            <Pillars />
          </div>
        </section>

        <PhotoChapters
          id="island"
          title="Sri Lanka beyond the conference"
          intro="Stay a few days longer. Beaches, misty tea country and ancient cities are all within reach."
        />

        <ClosingBand />
      </div>
    </>
  );
}

import Image from "next/image";
import { event } from "@/lib/content";
import wordmark from "@/public/brand/wordmark.png";
import { Compass } from "./Compass";
import { MapLink } from "./MapLink";
import { RegisterButton } from "./RegisterButton";

/** When, where, how long and how much, set out as a travel ticket to Sri Lanka. */
export function KeyDetails() {
  return (
    // Sits above the drifting petals, so nothing crosses the ticket
    <section aria-labelledby="details-title" className="on-dark relative isolate z-[41] overflow-hidden bg-[#020a11] py-16 text-white lg:py-24">
      <Compass className="absolute top-1/2 left-1/2 -z-10 w-[72rem] max-w-none -translate-1/2 text-saffron-300/10" />
      <div className="shell">
        <h2 id="details-title" className="sr-only">
          Key details
        </h2>

        <dl className="ticket mx-auto grid max-w-6xl lg:grid-cols-[1fr_20rem]">
          <div className="relative overflow-hidden rounded-t-3xl bg-pearl text-ocean-950 lg:rounded-l-3xl lg:rounded-tr-none">
            <div aria-hidden="true" className="wave-border mt-5" />
            <div className="px-6 pt-7 pb-9 sm:px-10 lg:px-12 lg:pb-11">
              <Image src={wordmark} alt="" sizes="180px" className="h-5 w-auto" />
              <div className="mt-7">
                <dt className="text-lg text-lotus-600">Date</dt>
                <dd className="mt-1 font-display text-[clamp(2.75rem,1.2rem+4.4vw,5rem)] leading-[0.9] font-bold uppercase">
                  {event.dateLabel ?? "To be announced"}
                </dd>
              </div>
              <div className="mt-8 grid gap-7 border-t-2 border-dashed border-ocean-950/20 pt-7 sm:grid-cols-[1fr_auto] sm:gap-12">
                <div>
                  <dt className="text-lg text-lotus-600">Venue</dt>
                  <dd className="mt-1">
                    <span className="block font-display text-3xl leading-tight font-semibold">{event.venue ?? "To be announced"}</span>
                    <MapLink className="mt-2 text-lg text-ocean-900" />
                  </dd>
                </div>
                <div>
                  <dt className="text-lg text-lotus-600">Duration</dt>
                  <dd className="mt-1 font-display text-3xl leading-tight font-semibold">{event.duration}</dd>
                </div>
              </div>
            </div>
          </div>

          <div className="ticket-stub relative flex flex-col justify-center rounded-b-3xl bg-linear-to-br from-lotus-600 to-lotus-700 px-6 py-10 text-center sm:px-10 lg:rounded-r-3xl lg:rounded-bl-none">
            <dt className="text-lg text-white/90">Delegate fee</dt>
            <dd className="mt-2 font-display font-bold">
              <span className="block text-8xl leading-none">{event.fee.earlyBird}</span>
              <span className="mt-3 block text-2xl font-medium">
                Early bird <s className="ml-1.5 text-white/75">{event.fee.regular}</s>
              </span>
            </dd>
            <dd className="mt-8">
              <RegisterButton className="btn btn-lg w-full max-w-64 bg-white text-lotus-700" />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

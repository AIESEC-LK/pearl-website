import Link from "next/link";
import { event } from "@/lib/content";
import { Countdown } from "./Countdown";
import { Moonstone } from "./Moonstone";

/** The close of a page: registration, and who to ask. */
export function ClosingBand() {
  return (
    <section id="register" aria-labelledby="register-title" className="on-dark relative isolate overflow-hidden bg-lotus-700 text-white">
      <Moonstone className="absolute top-full left-1/2 -z-10 w-[64rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-white/15" />
      <div className="shell flex flex-col items-center py-20 text-center sm:py-28">
        <h2 id="register-title" className="h-section max-w-3xl">
          {event.registerUrl ? "Save your place at PEARL" : "Registration opens soon"}
        </h2>
        <p className="lead mt-5 max-w-xl text-white/90">
          {event.registerUrl
            ? "Sign up now and start planning your trip to Sri Lanka."
            : "The dates, venue and sign-up form will be announced here. Until then, the team is happy to help."}
        </p>
        {event.startDate && (
          <div className="mt-10 w-full max-w-lg">
            <Countdown target={event.startDate} />
          </div>
        )}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {event.registerUrl && (
            <a href={event.registerUrl} className="btn btn-lg bg-white text-lotus-700">
              Register
            </a>
          )}
          <Link href="/contact" className="btn btn-light btn-lg">
            Contact the team
          </Link>
        </div>
      </div>
    </section>
  );
}

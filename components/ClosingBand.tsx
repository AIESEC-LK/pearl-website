import Image from "next/image";
import Link from "next/link";
import { event } from "@/lib/content";
import land from "@/public/art/land.webp";
import { Countdown } from "./Countdown";
import { RegisterButton } from "./RegisterButton";

/** The close of a page: registration, and who to ask. */
export function ClosingBand() {
  return (
    <section
      id="register"
      aria-labelledby="register-title"
      className="on-dark relative isolate overflow-hidden bg-[linear-gradient(#04202f,#0f3f5c_18%,#9c3a58_38%,#f08a5d_52%)] text-white"
    >
      <div className="sun absolute top-[14%] left-1/2 -z-10 w-[min(24rem,60vw)] -translate-x-1/2 opacity-90" />
      <Image src={land} alt="" fill sizes="100vw" className="-z-10 object-cover object-bottom" />
      <div className="absolute inset-0 -z-10 bg-ocean-950/45" />
      <div className="shell flex min-h-[min(46rem,88svh)] flex-col items-center justify-center py-24 text-center">
        <h2 id="register-title" className="h-section scene-title max-w-3xl">
          Save your place at PEARL
        </h2>
        <p className="lead scene-title mt-5 max-w-2xl">
          <span className="block">
            {event.dateLabel}, {event.venue}
          </span>
          <span className="mt-1.5 block">Registration is open for active AIESEC members.</span>
        </p>
        {event.startDate && (
          <div className="mt-10 w-full max-w-lg">
            <Countdown target={event.startDate} />
          </div>
        )}
        <div className="mt-9 mx-auto flex w-full max-w-72 flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center">
          <RegisterButton className="btn btn-primary btn-lg px-10" />
          <Link href="/contact" className="btn btn-light btn-lg bg-ocean-950/50">
            Contact the team
          </Link>
        </div>
      </div>
    </section>
  );
}

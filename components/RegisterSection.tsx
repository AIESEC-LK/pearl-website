import Image from "next/image";
import Link from "next/link";
import { event } from "@/lib/content";
import { photos } from "@/lib/photos";
import { isRegistrationOpen } from "@/lib/server/config";
import { Countdown } from "./Countdown";

/** The close of every page: the main action beside a photograph of the coast. */
export function RegisterSection() {
  const open = isRegistrationOpen;
  return (
    <section id="register" aria-labelledby="register-title" className="on-dark bg-ocean-900 text-white">
      <div className="grid lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-(--gutter) py-20 sm:py-24 lg:py-28 lg:pr-16 lg:pl-[max(var(--gutter),calc(100%-42rem))]">
          <p className="label text-coral-300">{event.name} registration</p>
          <h2 id="register-title" className="h-section mt-5 max-w-xl">
            {open ? "Save your place at PEARL" : "Registration opens soon"}
          </h2>
          <p className="lead mt-6 max-w-lg text-white/80">
            {open
              ? "Sign up now and start planning your trip to Sri Lanka."
              : "We are confirming the details. The delegate fee and deadline will appear here."}
          </p>

          {event.startDate && (
            <div className="mt-10 max-w-lg">
              <p className="mb-4 font-semibold">The conference starts in</p>
              <Countdown target={event.startDate} />
            </div>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            {open && (
              <Link href="/register" className="btn btn-primary btn-lg">
                Register
              </Link>
            )}
            {event.contactEmail && (
              <a href={`mailto:${event.contactEmail}`} className="btn btn-light btn-lg">
                Email the team
              </a>
            )}
            {!open && !event.contactEmail && (
              <Link href="/delegate-guide" className="btn btn-light btn-lg">
                Read the delegate guide
              </Link>
            )}
          </div>
        </div>

        <div className="relative min-h-[22rem] sm:min-h-[28rem]">
          <Image
            src={photos.close.src}
            alt={photos.close.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

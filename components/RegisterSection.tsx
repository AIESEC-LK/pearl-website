import Image from "next/image";
import Link from "next/link";
import { event } from "@/lib/content";
import emblem from "@/public/brand/emblem.png";
import { Countdown } from "./Countdown";

export function RegisterSection() {
  const open = Boolean(event.registrationUrl);
  return (
    <section id="register" aria-labelledby="register-title" className="on-dark relative overflow-hidden bg-ocean-900 py-20 text-white sm:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 id="register-title" className="h-section">
            {open ? "Save your place at PEARL" : "Registration opens soon"}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            {open
              ? "Sign up now and start planning your trip to Sri Lanka."
              : "We are confirming the details. The sign-up form, delegate fee and deadline will appear here."}
          </p>

          {event.startDate && (
            <div className="mt-8 max-w-xl">
              <p className="mb-3 font-bold">The conference starts in</p>
              <Countdown target={event.startDate} />
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {event.registrationUrl && (
              <a href={event.registrationUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Register
              </a>
            )}
            {event.contactEmail && (
              <a href={`mailto:${event.contactEmail}`} className="btn btn-light">
                Email the team
              </a>
            )}
            {!open && !event.contactEmail && (
              <Link href="/delegate-guide" className="btn btn-light">
                Read the delegate guide
              </Link>
            )}
          </div>
        </div>

        <Image src={emblem} alt="" sizes="(min-width: 1024px) 28rem, 70vw" className="mx-auto w-full max-w-md" />
      </div>
    </section>
  );
}

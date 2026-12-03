import type { Metadata } from "next";
import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import { Compass } from "@/components/Compass";
import { event } from "@/lib/content";
import train from "@/public/art/train.webp";

export const metadata: Metadata = {
  title: "Register",
  description: `Register as a delegate for ${event.name} in Sri Lanka.`,
};

export default function Register() {
  return (
    <section aria-labelledby="page-title" className="relative isolate z-[41] overflow-hidden bg-pearl">
      <div aria-hidden="true" className="wave-border" />
      <Compass className="absolute top-40 -left-96 -z-10 w-[56rem] max-w-none text-coral-500/20" />
      <div className="shell grid gap-10 py-10 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-14">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <h1 id="page-title" className="h-hero text-ocean-950">
            Join us in <span className="text-lotus-600">Sri Lanka</span>
          </h1>
          <p className="mt-6 text-lg text-ink-soft">
            <span className="block">Registration is for active AIESEC members.</span>
            <span className="block">Sign in with your AIESEC account to fill in the form.</span>
          </p>
          <a href={event.registerUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg mt-7">
            <span className="lg:hidden">Open the registration form</span>
            <span className="hidden lg:inline">Open the form in a new tab</span>
            <Arrow />
          </a>
          <p className="mt-4 hidden text-ink-soft lg:block">
            <span className="block">Does it say &ldquo;You need access&rdquo;?</span>
            <span className="block">Open the form in a new tab and switch to your AIESEC account there.</span>
          </p>
          <p className="mt-4 text-ink-soft lg:hidden">If it says &ldquo;You need access&rdquo;, switch to your AIESEC account there.</p>
          <div className="relative mx-auto mt-10 aspect-square w-full max-w-sm lg:mx-0">
            <div className="sun absolute inset-[9%]" />
            <Image src={train} alt="A blue train crossing the Nine Arch Bridge near Ella" sizes="(min-width: 440px) 24rem, 90vw" className="absolute inset-0 size-full object-contain" />
          </div>
        </div>

        {/* Only on large screens: a form that scrolls inside the page is awkward on a phone, and signing in to Google inside it often fails.
            A lazy frame that is not displayed is never loaded. */}
        <div className="hidden overflow-hidden rounded-3xl border-2 border-ocean-950 bg-white shadow-[0.6rem_0.6rem_0_var(--color-lotus-600)] lg:block">
          <iframe loading="lazy" src={event.registerEmbedUrl} title={`${event.name} registration form`} className="block h-[max(40rem,calc(100svh-var(--header-h)-7rem))] w-full">
            Loading the registration form…
          </iframe>
        </div>
      </div>
    </section>
  );
}

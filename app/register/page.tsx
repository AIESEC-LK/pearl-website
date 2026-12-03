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
            Open the form in a new tab
            <Arrow />
          </a>
          <p className="mt-4 text-ink-soft">
            <span className="block">Does it say &ldquo;You need access&rdquo;?</span>
            <span className="block">Open the form in a new tab and switch to your AIESEC account there.</span>
          </p>
          <div className="relative mt-10 hidden aspect-square max-w-sm lg:block">
            <div className="sun absolute inset-[9%]" />
            <Image src={train} alt="A blue train crossing the Nine Arch Bridge near Ella" sizes="24rem" className="absolute inset-0 size-full object-contain" />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border-2 border-ocean-950 bg-white shadow-[0.6rem_0.6rem_0_var(--color-lotus-600)]">
          <iframe src={event.registerEmbedUrl} title={`${event.name} registration form`} className="block h-[max(40rem,calc(100svh-var(--header-h)-7rem))] w-full">
            Loading the registration form…
          </iframe>
        </div>
      </div>
    </section>
  );
}

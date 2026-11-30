import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { RegistrationForm } from "@/components/RegistrationForm";
import { event } from "@/lib/content";
import { formatMoney } from "@/lib/registration";
import { isDemoMode, isRegistrationOpen } from "@/lib/server/config";

export const metadata: Metadata = {
  title: "Register",
  description: `Register as a delegate for ${event.name}.`,
};

export default function Register() {
  if (!isRegistrationOpen) {
    return (
      <>
        <PageHero title="Registration opens soon" intro="We are confirming the delegate fee, dates and deadline." />
        <div className="shell py-16">
          <div className="flex flex-wrap gap-3">
            <Link href="/delegate-guide" className="btn btn-primary">
              Read the delegate guide
            </Link>
            <Link href="/faq" className="btn btn-outline">
              Read the FAQ
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero title="Register for PEARL" intro="Tell us about yourself, then pay the delegate fee to confirm your place." />

      <div className="shell grid items-start gap-12 py-14 lg:grid-cols-[1fr_20rem]">
        <RegistrationForm />

        <aside aria-label="Delegate fee" className="petal order-first bg-lagoon-100 p-8 lg:sticky lg:top-24 lg:order-last">
          <h2 className="text-2xl font-extrabold">Delegate fee</h2>
          <p className="mt-2 font-display text-4xl font-extrabold text-ocean-900">
            {formatMoney(event.fee.amountCents, event.fee.currency)}
          </p>
          {isDemoMode && (
            <p className="mt-4">
              <strong>This is a test version.</strong> The fee is a sample and no money is taken. Use made-up details.
            </p>
          )}
          <ol className="mt-5 list-decimal space-y-2 pl-5">
            <li>Fill in your details</li>
            <li>Pay the fee</li>
            <li>Keep your reference number</li>
          </ol>
        </aside>
      </div>
    </>
  );
}

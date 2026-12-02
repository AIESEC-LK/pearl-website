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
        <div className="shell pt-10 pb-24">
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

      <div className="shell grid items-start gap-12 pt-12 pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-16 lg:pb-32">
        <div className="lg:col-span-8">
          <RegistrationForm />
        </div>

        <aside
          aria-label="Delegate fee"
          className="on-dark order-first bg-ocean-900 p-8 text-white sm:p-10 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:order-last lg:col-span-4"
        >
          <h2 className="label text-coral-300">Delegate fee</h2>
          <p className="numeral mt-3 text-6xl">{formatMoney(event.fee.amountCents, event.fee.currency)}</p>
          {isDemoMode && (
            <p className="mt-5 border-l-2 border-saffron-300 pl-4 text-white/85">
              <strong className="text-white">This is a test version.</strong> The fee is a sample and no money is
              taken. Use made-up details.
            </p>
          )}
          <ol className="mt-8 border-t border-white/15">
            {["Fill in your details", "Pay the fee", "Keep your reference number"].map((step, i) => (
              <li key={step} className="flex items-baseline gap-4 border-b border-white/15 py-3.5">
                <span className="numeral text-coral-300">{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  );
}

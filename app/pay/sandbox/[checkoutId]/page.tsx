import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SubmitButton } from "@/components/SubmitButton";
import { formatMoney } from "@/lib/registration";
import { isDemoMode } from "@/lib/server/config";
import { findCheckout } from "@/lib/server/registrations";
import { simulatePayment } from "./actions";

export const metadata: Metadata = {
  title: "Test payment",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

/** Stands in for the gateway's hosted payment page. It deliberately has no card fields. */
export default function Page({ params }: PageProps<"/pay/sandbox/[checkoutId]">) {
  return (
    <div className="shell max-w-xl! pt-14 pb-24 sm:pt-20">
      <Suspense fallback={<p role="status">Opening the test payment</p>}>
        {params.then(({ checkoutId }) => (
          <Checkout checkoutId={checkoutId} />
        ))}
      </Suspense>
    </div>
  );
}

function Checkout({ checkoutId }: { checkoutId: string }) {
  if (!isDemoMode) notFound();
  const payment = findCheckout(checkoutId);
  if (!payment || payment.provider !== "mock") notFound();

  return (
    <div className="border-2 border-dashed border-saffron-300 bg-white p-8 sm:p-10">
      <h1 className="h-section">Test payment</h1>
      <p className="mt-4 text-ink-soft">
        This page imitates a payment gateway. <strong>No money moves.</strong> Never enter real card or bank details here.
      </p>

      <dl className="mt-8 bg-shell p-6">
        <dt className="text-ink-soft">Amount for {payment.reference}</dt>
        <dd className="numeral mt-1 text-5xl">{formatMoney(payment.amount_cents, payment.currency)}</dd>
      </dl>

      {payment.status === "created" ? (
        <div className="mt-6 flex flex-col gap-3">
          <form action={simulatePayment.bind(null, checkoutId, "payment.succeeded")}>
            <SubmitButton pendingLabel="Processing" className="btn btn-primary w-full">
              Simulate successful payment
            </SubmitButton>
          </form>
          <form action={simulatePayment.bind(null, checkoutId, "payment.failed")}>
            <SubmitButton pendingLabel="Processing" className="btn btn-outline w-full">
              Simulate declined payment
            </SubmitButton>
          </form>
          <form action={simulatePayment.bind(null, checkoutId, "checkout.cancelled")}>
            <SubmitButton pendingLabel="Cancelling" className="btn w-full underline">
              Cancel and go back
            </SubmitButton>
          </form>
        </div>
      ) : (
        <div className="mt-6">
          <p className="mb-4">This payment session has already been used.</p>
          <Link href={`/register/${payment.access_token}`} className="btn btn-primary">
            View your registration
          </Link>
        </div>
      )}
    </div>
  );
}

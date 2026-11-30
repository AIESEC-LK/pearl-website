import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SubmitButton } from "@/components/SubmitButton";
import { formatMoney } from "@/lib/registration";
import { isRegistrationOpen } from "@/lib/server/config";
import { findByToken, hasConfirmedRegistration, latestPayment } from "@/lib/server/registrations";
import { startPayment } from "../actions";

// The address is private to the delegate: keep it out of search engines and referrer headers.
export const metadata: Metadata = {
  title: "Your registration",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Page({ params }: PageProps<"/register/[token]">) {
  return (
    <div className="shell max-w-2xl! py-16">
      <Suspense fallback={<p role="status">Loading your registration</p>}>
        {params.then(({ token }) => (
          <Status token={token} />
        ))}
      </Suspense>
    </div>
  );
}

function Status({ token }: { token: string }) {
  if (!isRegistrationOpen) notFound();
  const registration = findByToken(token);
  if (!registration) notFound();

  const payment = latestPayment(registration.id);
  const confirmed = registration.status === "confirmed";
  const duplicate = !confirmed && hasConfirmedRegistration(registration.email);
  const canPay = registration.status === "pending_payment" && !duplicate;

  let title = "Pay to confirm your place";
  let message = "Your details are saved. Your place is confirmed once the fee is paid.";
  if (confirmed) {
    title = "Your place is confirmed";
    message = "We have your payment. Keep the reference number below.";
  } else if (duplicate) {
    title = "This email is already registered";
    message = "Another registration with this email is confirmed. Contact the team if you were charged twice.";
  } else if (payment?.status === "failed") {
    title = "Your payment did not go through";
    message = "No place has been confirmed yet. Try again, or use another payment method.";
  } else if (payment?.status === "cancelled") {
    title = "Payment cancelled";
    message = "Your details are saved. Pay when you are ready.";
  }

  const details = [
    ["Reference", registration.reference],
    ["Name", registration.full_name],
    ["Email", registration.email],
    ["Delegate fee", formatMoney(registration.amount_cents, registration.currency)],
    ["Status", confirmed ? "Confirmed" : "Awaiting payment"],
  ];

  return (
    <>
      <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-ink-soft">{message}</p>

      <dl className={`petal mt-8 p-8 ${confirmed ? "bg-tea-100" : "bg-shell"}`}>
        {details.map(([label, value]) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-6 border-b border-ocean-900/10 py-3 last:border-b-0">
            <dt className="text-ink-soft">{label}</dt>
            <dd className="font-bold break-all">{value}</dd>
          </div>
        ))}
      </dl>

      {canPay && <p className="mt-6">Bookmark this page so you can come back to it. We do not send emails yet.</p>}

      <div className="mt-6 flex flex-wrap gap-3">
        {canPay && (
          <form action={startPayment.bind(null, token)}>
            <SubmitButton pendingLabel="Opening payment">
              {payment?.status === "failed" ? "Try payment again" : "Pay delegate fee"}
            </SubmitButton>
          </form>
        )}
        <Link href="/delegate-guide" className="btn btn-outline">
          Read the delegate guide
        </Link>
      </div>
    </>
  );
}

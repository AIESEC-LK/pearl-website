"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { event } from "@/lib/content";
import { parseRegistration, type RegistrationState } from "@/lib/registration";
import { isRegistrationOpen } from "@/lib/server/config";
import { payments } from "@/lib/server/payments";
import { createRegistration, findByToken, hasConfirmedRegistration, recordCheckout } from "@/lib/server/registrations";

// A basic brake on scripted sign-ups. It is per server process; use a shared limiter in production.
const attempts = new Map<string, { count: number; resetAt: number }>();

function tooManyAttempts(key: string) {
  const now = Date.now();
  if (attempts.size > 5000) attempts.clear();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + 10 * 60_000 });
    return false;
  }
  entry.count += 1;
  // Generous, because many delegates may share one campus or office network.
  return entry.count > 30;
}

export async function submitRegistration(_: RegistrationState, form: FormData): Promise<RegistrationState> {
  const fail = (message: string): RegistrationState => ({ errors: {}, message });

  if (!isRegistrationOpen) return fail("Registration is not open yet.");

  // Hidden field that people never see, but form-filling bots complete
  if (form.get("website")) return fail("Your registration could not be sent.");

  const { values, errors } = parseRegistration(form);
  if (Object.keys(errors).length > 0) return { errors, message: null };

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooManyAttempts(ip)) return fail("Too many attempts. Wait a few minutes, then try again.");

  let token: string;
  try {
    if (hasConfirmedRegistration(values.email)) {
      return {
        errors: { email: "This email already has a confirmed registration. Contact the team to change it." },
        message: null,
      };
    }
    token = createRegistration(values, event.fee);
  } catch (error) {
    console.error("Saving a registration failed", error instanceof Error ? error.message : error);
    return fail("We could not save your registration. Try again in a moment.");
  }

  redirect(`/register/${token}`);
}

export async function startPayment(token: string) {
  if (!isRegistrationOpen) redirect("/register");

  const registration = findByToken(token);
  if (!registration) redirect("/register");
  if (registration.status !== "pending_payment" || hasConfirmedRegistration(registration.email)) {
    redirect(`/register/${token}`);
  }

  const checkout = await payments.createCheckout({
    amountCents: registration.amount_cents,
    currency: registration.currency,
    description: `${event.name} delegate fee`,
    reference: registration.reference,
    customer: { name: registration.full_name, email: registration.email, phone: registration.phone },
    // A real gateway needs these as full URLs, including the site's domain.
    successUrl: `/register/${token}`,
    cancelUrl: `/register/${token}`,
  });
  recordCheckout(registration, payments.name, checkout.checkoutId);

  redirect(checkout.url);
}

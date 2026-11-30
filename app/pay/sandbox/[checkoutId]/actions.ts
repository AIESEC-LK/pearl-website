"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/server/config";
import { handleWebhook } from "@/lib/server/payments";
import { signWebhook } from "@/lib/server/payments/mock";
import type { PaymentEvent } from "@/lib/server/payments/types";
import { findCheckout } from "@/lib/server/registrations";

const outcomes: PaymentEvent["type"][] = ["payment.succeeded", "payment.failed", "checkout.cancelled"];

/** Plays the gateway's part: sends a signed result through the same code a real webhook uses. */
export async function simulatePayment(checkoutId: string, outcome: PaymentEvent["type"]) {
  if (!isDemoMode || !outcomes.includes(outcome)) redirect("/register");

  const payment = findCheckout(checkoutId);
  if (!payment || payment.provider !== "mock") redirect("/register");

  if (payment.status === "created") {
    const body = JSON.stringify({
      id: `evt_test_${randomUUID()}`,
      type: outcome,
      checkoutId,
      amountCents: payment.amount_cents,
      currency: payment.currency,
    } satisfies PaymentEvent);
    handleWebhook(body, signWebhook(body));
  }

  const statusPage = `/register/${payment.access_token}`;
  revalidatePath(statusPage);
  redirect(statusPage);
}

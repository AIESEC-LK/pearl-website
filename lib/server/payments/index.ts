import "server-only";
import { applyPaymentEvent } from "../registrations";
import { mockProvider } from "./mock";
import type { PaymentProvider } from "./types";

/** Swap this for the real gateway once its account and keys are ready. */
export const payments: PaymentProvider = mockProvider;

/** The single route by which a payment result reaches the database. */
export function handleWebhook(rawBody: string, signatureHeader: string | null) {
  const event = payments.verifyWebhook(rawBody, signatureHeader);
  return event ? applyPaymentEvent(event) : ("invalid_signature" as const);
}

import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { PaymentEvent, PaymentProvider } from "./types";

/**
 * A pretend gateway. No money moves and no card details are collected.
 *
 * It behaves like a hosted checkout: create a session, send the delegate to it,
 * then report the result through a signed webhook ("t=<unix>,v1=<hmac>").
 */

const globalForMock = globalThis as unknown as { pearlWebhookSecret?: string };

function secret() {
  // Without a configured secret, a random one lasts as long as the server process.
  return (
    process.env.PAYMENT_WEBHOOK_SECRET ||
    (globalForMock.pearlWebhookSecret ??= randomBytes(32).toString("hex"))
  );
}

const TOLERANCE_SECONDS = 300;
const hmac = (timestamp: number, body: string) => createHmac("sha256", secret()).update(`${timestamp}.${body}`).digest("hex");

export function signWebhook(body: string) {
  const timestamp = Math.floor(Date.now() / 1000);
  return `t=${timestamp},v1=${hmac(timestamp, body)}`;
}

export const mockProvider: PaymentProvider = {
  name: "mock",

  async createCheckout() {
    const checkoutId = `chk_test_${randomBytes(16).toString("hex")}`;
    return { checkoutId, url: `/pay/sandbox/${checkoutId}` };
  },

  verifyWebhook(rawBody, signatureHeader) {
    const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signatureHeader ?? "");
    if (!match) return null;

    const timestamp = Number(match[1]);
    if (Math.abs(Date.now() / 1000 - timestamp) > TOLERANCE_SECONDS) return null;
    if (!timingSafeEqual(Buffer.from(match[2]), Buffer.from(hmac(timestamp, rawBody)))) return null;

    try {
      const event = JSON.parse(rawBody) as PaymentEvent;
      const valid =
        typeof event.id === "string" &&
        typeof event.checkoutId === "string" &&
        typeof event.currency === "string" &&
        Number.isInteger(event.amountCents) &&
        ["payment.succeeded", "payment.failed", "checkout.cancelled"].includes(event.type);
      return valid ? event : null;
    } catch {
      return null;
    }
  },
};

import "server-only";
import { randomBytes, randomInt } from "node:crypto";
import type { RegistrationValues } from "@/lib/registration";
import { db, transaction } from "./db";
import type { PaymentEvent } from "./payments/types";

/** Every SQL query lives here, so changing database means changing only this folder. */

export type Registration = {
  id: number;
  reference: string;
  access_token: string;
  full_name: string;
  email: string;
  phone: string;
  amount_cents: number;
  currency: string;
  status: "pending_payment" | "confirmed" | "cancelled";
};

export type Payment = {
  id: number;
  registration_id: number;
  provider: string;
  provider_checkout_id: string;
  amount_cents: number;
  currency: string;
  status: "created" | "succeeded" | "failed" | "cancelled";
};

// No 0/O or 1/I, so a reference can be read out loud
const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const newReference = () => `PEARL-${Array.from({ length: 8 }, () => alphabet[randomInt(alphabet.length)]).join("")}`;

export function hasConfirmedRegistration(email: string) {
  return Boolean(db().prepare("SELECT 1 FROM registrations WHERE email = ? AND status = 'confirmed'").get(email));
}

export function createRegistration(v: RegistrationValues, fee: { amountCents: number; currency: string }) {
  const accessToken = randomBytes(32).toString("base64url");
  db()
    .prepare(
      `INSERT INTO registrations (
         reference, access_token, full_name, email, phone, country, entity, role,
         dietary, dietary_notes, access_notes, emergency_name, emergency_phone,
         needs_invitation, consented_at, amount_cents, currency
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      newReference(), accessToken, v.fullName, v.email, v.phone, v.country, v.entity, v.role,
      v.dietary, v.dietaryNotes, v.accessNotes, v.emergencyName, v.emergencyPhone,
      v.needsInvitation ? 1 : 0, new Date().toISOString(), fee.amountCents, fee.currency,
    );
  return accessToken;
}

export function findByToken(token: string) {
  return db().prepare("SELECT * FROM registrations WHERE access_token = ?").get(token) as Registration | undefined;
}

export function latestPayment(registrationId: number) {
  return db()
    .prepare("SELECT * FROM payments WHERE registration_id = ? ORDER BY id DESC LIMIT 1")
    .get(registrationId) as Payment | undefined;
}

export function findCheckout(checkoutId: string) {
  return db()
    .prepare(
      `SELECT p.*, r.access_token, r.reference
         FROM payments p JOIN registrations r ON r.id = p.registration_id
        WHERE p.provider_checkout_id = ?`,
    )
    .get(checkoutId) as (Payment & { access_token: string; reference: string }) | undefined;
}

export function recordCheckout(registration: Registration, provider: string, checkoutId: string) {
  db()
    .prepare(
      "INSERT INTO payments (registration_id, provider, provider_checkout_id, amount_cents, currency) VALUES (?, ?, ?, ?, ?)",
    )
    .run(registration.id, provider, checkoutId, registration.amount_cents, registration.currency);
}

/** Applies a verified gateway event. Safe to call more than once with the same event. */
export function applyPaymentEvent(event: PaymentEvent) {
  return transaction(() => {
    const seen = db().prepare("SELECT 1 FROM webhook_events WHERE id = ?").get(event.id);
    if (seen) return "duplicate" as const;

    const payment = findCheckout(event.checkoutId);
    if (!payment) return "unknown_checkout" as const;
    if (payment.amount_cents !== event.amountCents || payment.currency !== event.currency) {
      return "amount_mismatch" as const;
    }

    db().prepare("INSERT INTO webhook_events (id, type) VALUES (?, ?)").run(event.id, event.type);

    const status = { "payment.succeeded": "succeeded", "payment.failed": "failed", "checkout.cancelled": "cancelled" }[
      event.type
    ];
    // A successful payment is final: a late failure notice must not undo it.
    db()
      .prepare(
        "UPDATE payments SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ? AND status <> 'succeeded'",
      )
      .run(status, payment.id);

    if (status === "succeeded") {
      // OR IGNORE covers a second payment for an email that already has a confirmed place.
      // That payment stays recorded as succeeded so the team can find and refund it.
      db()
        .prepare(
          "UPDATE OR IGNORE registrations SET status = 'confirmed', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?",
        )
        .run(payment.registration_id);
    }
    return "applied" as const;
  });
}

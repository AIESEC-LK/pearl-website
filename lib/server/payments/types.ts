/** What the site needs from a payment gateway. A real gateway implements this interface. */
export interface PaymentProvider {
  name: string;

  /** Creates a hosted checkout. The delegate is sent to the returned URL to pay. */
  createCheckout(order: {
    amountCents: number;
    currency: string;
    description: string;
    reference: string;
    customer: { name: string; email: string; phone: string };
    successUrl: string;
    cancelUrl: string;
  }): Promise<{ checkoutId: string; url: string }>;

  /** Returns the event only if the signature proves the gateway sent it. */
  verifyWebhook(rawBody: string, signatureHeader: string | null): PaymentEvent | null;
}

export type PaymentEvent = {
  id: string;
  type: "payment.succeeded" | "payment.failed" | "checkout.cancelled";
  checkoutId: string;
  amountCents: number;
  currency: string;
};

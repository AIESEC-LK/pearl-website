import { isRegistrationOpen } from "@/lib/server/config";
import { handleWebhook } from "@/lib/server/payments";

/** Where the payment gateway reports results. Only correctly signed requests change anything. */
export async function POST(request: Request) {
  if (!isRegistrationOpen) return new Response("Not found", { status: 404 });

  const body = await request.text();
  if (body.length > 10_000) return new Response("Payload too large", { status: 413 });

  const result = handleWebhook(body, request.headers.get("payments-signature"));
  const status = { applied: 200, duplicate: 200, invalid_signature: 401, unknown_checkout: 404, amount_mismatch: 422 }[result];
  return Response.json({ result }, { status });
}

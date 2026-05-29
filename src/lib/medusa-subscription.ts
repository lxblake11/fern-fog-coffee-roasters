const MEDUSA_URL =
  process.env.NEXT_PUBLIC_MEDUSA_URL ?? "http://localhost:9000";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY ?? "";

export type Cadence = "weekly" | "fortnightly" | "monthly";

export type Subscription = {
  id: string;
  customer_id: string;
  variant_id: string;
  cadence: Cadence;
  status: "active" | "paused" | "cancelled";
  quantity: number;
  next_delivery_date: string;
};

export async function createSubscription(input: {
  customer_id: string;
  variant_id: string;
  cadence: Cadence;
  quantity?: number;
}): Promise<Subscription> {
  const res = await fetch(`${MEDUSA_URL}/store/subscriptions`, {
    method: "POST",
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ quantity: 1, ...input }),
  });
  if (!res.ok) throw new Error(`Medusa ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.subscription;
}

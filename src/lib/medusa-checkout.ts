// Checkout-stage cart helpers. Builds on medusa-cart.ts.
const MEDUSA_URL =
  process.env.NEXT_PUBLIC_MEDUSA_URL ?? "http://localhost:9000";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY ?? "";

const CART_FIELDS = [
  "id", "email", "subtotal", "total", "shipping_total", "tax_total",
  "currency_code", "shipping_address", "billing_address",
  "*items", "*items.variant", "*items.variant.product",
  "*items.variant.options", "*items.variant.options.option",
  "*shipping_methods", "*payment_collection",
  "*payment_collection.payment_sessions",
].join(",");

async function api(path: string, init?: RequestInit) {
  const res = await fetch(`${MEDUSA_URL}${path}`, {
    ...init,
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) throw new Error(`Medusa ${res.status}: ${await res.text()}`);
  return res.json();
}

export type Address = {
  first_name: string;
  last_name: string;
  address_1: string;
  address_2?: string;
  city: string;
  province: string;
  postal_code: string;
  country_code: string;
  phone?: string;
};

export type ShippingOption = {
  id: string;
  name: string;
  amount: number;
  provider_id: string;
};

export async function updateCart(
  cartId: string,
  data: { email?: string; shipping_address?: Address; billing_address?: Address }
) {
  const r = await api(`/store/carts/${cartId}?fields=${CART_FIELDS}`, {
    method: "POST",
    body: JSON.stringify(data),
  });
  return r.cart;
}

export async function listShippingOptions(cartId: string): Promise<ShippingOption[]> {
  const r = await api(`/store/shipping-options?cart_id=${cartId}`);
  return r.shipping_options;
}

export async function setShippingMethod(cartId: string, optionId: string) {
  const r = await api(
    `/store/carts/${cartId}/shipping-methods?fields=${CART_FIELDS}`,
    { method: "POST", body: JSON.stringify({ option_id: optionId }) }
  );
  return r.cart;
}

export async function createPaymentCollection(cartId: string) {
  const r = await api(`/store/payment-collections`, {
    method: "POST",
    body: JSON.stringify({ cart_id: cartId }),
  });
  return r.payment_collection;
}

export async function initiatePaymentSession(
  paymentCollectionId: string,
  providerId: string = "pp_stripe_stripe"
) {
  const r = await api(
    `/store/payment-collections/${paymentCollectionId}/payment-sessions`,
    { method: "POST", body: JSON.stringify({ provider_id: providerId }) }
  );
  return r.payment_collection;
}

export async function completeCart(cartId: string) {
  const r = await api(`/store/carts/${cartId}/complete`, { method: "POST" });
  return r; // { type: "order", order } or { type: "cart", cart, error }
}

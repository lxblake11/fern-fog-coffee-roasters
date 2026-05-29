// Browser-side Medusa cart helpers. Server-side fetch lives in medusa.ts.
const MEDUSA_URL =
  process.env.NEXT_PUBLIC_MEDUSA_URL ?? "http://localhost:9000";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY ?? "";
const REGION_ID = process.env.NEXT_PUBLIC_MEDUSA_REGION_ID ?? "";

const CART_FIELDS = [
  "id", "subtotal", "total", "currency_code",
  "*items", "*items.variant", "*items.variant.product",
  "*items.variant.options", "*items.variant.options.option",
].join(",");

export type MedusaLineItem = {
  id: string;
  variant_id: string;
  quantity: number;
  unit_price: number;
  product_title?: string;
  variant?: {
    id: string;
    title: string;
    product?: { id: string; handle: string; title: string };
    options?: { value: string; option?: { title: string } }[];
  };
};

export type MedusaCart = {
  id: string;
  subtotal: number;
  total: number;
  currency_code: string;
  items: MedusaLineItem[];
};

async function cartFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${MEDUSA_URL}${path}`, {
    ...init,
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) throw new Error(`Medusa cart ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function createCart(): Promise<MedusaCart> {
  const data = await cartFetch(`/store/carts?fields=${CART_FIELDS}`, {
    method: "POST",
    body: JSON.stringify({ region_id: REGION_ID }),
  });
  return data.cart;
}

export async function getCart(cartId: string): Promise<MedusaCart | null> {
  try {
    const data = await cartFetch(`/store/carts/${cartId}?fields=${CART_FIELDS}`);
    return data.cart;
  } catch {
    return null;
  }
}

export async function addLineItem(
  cartId: string,
  variantId: string,
  quantity: number
): Promise<MedusaCart> {
  const data = await cartFetch(
    `/store/carts/${cartId}/line-items?fields=${CART_FIELDS}`,
    {
      method: "POST",
      body: JSON.stringify({ variant_id: variantId, quantity }),
    }
  );
  return data.cart;
}

export async function updateLineItem(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<MedusaCart> {
  const data = await cartFetch(
    `/store/carts/${cartId}/line-items/${lineId}?fields=${CART_FIELDS}`,
    {
      method: "POST",
      body: JSON.stringify({ quantity }),
    }
  );
  return data.cart;
}

export async function deleteLineItem(
  cartId: string,
  lineId: string
): Promise<MedusaCart> {
  const data = await cartFetch(
    `/store/carts/${cartId}/line-items/${lineId}?fields=${CART_FIELDS}`,
    { method: "DELETE" }
  );
  return data.parent ?? data.cart;
}

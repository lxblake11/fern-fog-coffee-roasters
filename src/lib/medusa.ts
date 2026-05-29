import type { Product, ProductVariant } from "./products";
import { getPresentation } from "./presentation";

const MEDUSA_URL =
  process.env.NEXT_PUBLIC_MEDUSA_URL ?? "http://localhost:9000";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY ?? "";
const REGION_ID = process.env.NEXT_PUBLIC_MEDUSA_REGION_ID ?? "";

const PRODUCT_FIELDS = [
  "id", "title", "handle", "description", "thumbnail",
  "*variants", "*variants.options", "*variants.options.option",
  "variants.calculated_price.calculated_amount", "*categories",
].join(",");

async function medusaFetch(path: string) {
  const res = await fetch(`${MEDUSA_URL}${path}`, {
    headers: { "x-publishable-api-key": PUBLISHABLE_KEY },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Medusa ${res.status}: ${await res.text()}`);
  return res.json();
}

type MedusaVariant = {
  id: string;
  title: string;
  options?: { value: string; option?: { title: string } }[];
  calculated_price?: { calculated_amount: number };
};

type MedusaProduct = {
  id: string;
  title: string;
  handle: string;
  description: string;
  thumbnail: string | null;
  variants: MedusaVariant[];
  categories?: { name: string }[];
};

function toProduct(m: MedusaProduct): Product {
  const pres = getPresentation(m.handle);

  const variants: ProductVariant[] = [];
  const sizeAmount: Record<string, number> = {};
  const grindSet = new Set<string>();

  for (const v of m.variants ?? []) {
    let size: string | undefined;
    let grind: string | undefined;
    for (const o of v.options ?? []) {
      if (o.option?.title === "Size") size = o.value;
      if (o.option?.title === "Grind") grind = o.value;
    }
    const amt = v.calculated_price?.calculated_amount;
    if (size && grind && typeof amt === "number") {
      variants.push({ id: v.id, size, grind, price: amt });
      if (sizeAmount[size] === undefined) sizeAmount[size] = amt;
      grindSet.add(grind);
    }
  }

  const base = sizeAmount["250g"] ?? Math.min(...Object.values(sizeAmount));
  const sizes = ["250g", "1kg"]
    .filter((s) => sizeAmount[s] !== undefined)
    .map((label) => ({ label, priceModifier: (sizeAmount[label] ?? base) - base }));

  const kind = m.categories?.some((c) => c.name === "Blends") ? "Blend" : "Single Origin";

  return {
    id: m.id, handle: m.handle, name: m.title,
    origin: pres.origin,
    country: kind === "Blend" ? "Blend" : pres.origin.split(" · ")[0],
    notes: pres.notes, price: base,
    objClass: pres.objClass, bagLabel: pres.bagLabel,
    image: m.thumbnail ?? undefined,
    process: pres.process, altitude: pres.altitude, roastLevel: pres.roastLevel,
    kind, story: m.description,
    sizes,
    grinds: ["Whole bean", "Filter", "Espresso", "French press"].filter((g) => grindSet.has(g)),
    variants,
  };
}

export async function getProducts(): Promise<Product[]> {
  const q = new URLSearchParams({ limit: "20", region_id: REGION_ID, fields: PRODUCT_FIELDS });
  const data = await medusaFetch(`/store/products?${q}`);
  return (data.products as MedusaProduct[]).map(toProduct);
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  const q = new URLSearchParams({ handle, region_id: REGION_ID, fields: PRODUCT_FIELDS });
  const data = await medusaFetch(`/store/products?${q}`);
  const first = (data.products as MedusaProduct[])[0];
  return first ? toProduct(first) : undefined;
}

export type ProductVariant = {
  id: string;
  size: string;
  grind: string;
  price: number;
};

export type Product = {
  id: string;
  handle: string;
  name: string;
  origin: string;
  country: string;
  notes: string;
  price: number;
  objClass: string;
  bagLabel: string;
  image?: string;
  process: string;
  altitude: string;
  roastLevel: "Light" | "Medium" | "Dark";
  kind: "Single Origin" | "Blend";
  story: string;
  sizes: { label: string; priceModifier: number }[];
  grinds: string[];
  variants: ProductVariant[];
};

const GRINDS = ["Whole bean", "Filter", "Espresso", "French press"];
const SIZES = [
  { label: "250g", priceModifier: 0 },
  { label: "1kg", priceModifier: 18 },
];

// Static fallback list — used by generateStaticParams + as type carrier.
// Live data comes from Medusa via lib/medusa.ts.
export const products: Product[] = [
  { id: "yirgacheffe", handle: "yirgacheffe", name: "Yirgacheffe", origin: "Ethiopia · Washed", country: "Ethiopia", notes: "Jasmine, bergamot, stone fruit.", price: 22, objClass: "bg-obj-1", bagLabel: "Ethiopia\nYirgacheffe", process: "Washed", altitude: "1,900–2,200m", roastLevel: "Light", kind: "Single Origin", story: "", sizes: SIZES, grinds: GRINDS, variants: [] },
  { id: "huila", handle: "huila", name: "Huila", origin: "Colombia · Washed", country: "Colombia", notes: "Red apple, caramel, cocoa.", price: 22, objClass: "bg-obj-2", bagLabel: "Colombia\nHuila", process: "Washed", altitude: "1,600–1,900m", roastLevel: "Medium", kind: "Single Origin", story: "", sizes: SIZES, grinds: GRINDS, variants: [] },
  { id: "old-growth", handle: "old-growth", name: "Old Growth", origin: "House Blend", country: "Blend", notes: "Dark chocolate, molasses, walnut.", price: 22, objClass: "bg-obj-3", bagLabel: "Old Growth\nBlend", process: "Blend", altitude: "Various", roastLevel: "Dark", kind: "Blend", story: "", sizes: SIZES, grinds: GRINDS, variants: [] },
  { id: "antigua", handle: "antigua", name: "Antigua", origin: "Guatemala · Washed", country: "Guatemala", notes: "Cocoa nib, brown sugar, orange.", price: 22, objClass: "bg-obj-1", bagLabel: "Guatemala\nAntigua", process: "Washed", altitude: "1,500–1,700m", roastLevel: "Medium", kind: "Single Origin", story: "", sizes: SIZES, grinds: GRINDS, variants: [] },
  { id: "marine-layer", handle: "marine-layer", name: "Marine Layer", origin: "House Blend", country: "Blend", notes: "Toffee, almond, soft citrus.", price: 22, objClass: "bg-obj-2", bagLabel: "Marine Layer\nBlend", process: "Blend", altitude: "Various", roastLevel: "Medium", kind: "Blend", story: "", sizes: SIZES, grinds: GRINDS, variants: [] },
  { id: "sidama", handle: "sidama", name: "Sidama", origin: "Ethiopia · Natural", country: "Ethiopia", notes: "Blueberry, cocoa, sweet wine.", price: 22, objClass: "bg-obj-3", bagLabel: "Ethiopia\nSidama", process: "Natural", altitude: "1,800–2,100m", roastLevel: "Light", kind: "Single Origin", story: "", sizes: SIZES, grinds: GRINDS, variants: [] },
];

export function getProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

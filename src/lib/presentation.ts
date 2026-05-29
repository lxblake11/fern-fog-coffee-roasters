import type { ProductGlyph } from "./products";

// Presentational copy lives in the frontend; commerce data lives in Medusa.
// Merged at fetch into a single typed Product. Keyed by Medusa handle.
export type Presentation = {
  origin: string;
  objClass: string;
  bagLabel: string;
  notes: string;
  process: string;
  altitude: string;
  roastLevel: "Light" | "Medium" | "Dark";
  glyph: ProductGlyph;
};

export const presentation: Record<string, Presentation> = {
  yirgacheffe: {
    origin: "Ethiopia · Washed", objClass: "bg-obj-1", bagLabel: "Ethiopia\nYirgacheffe",
    notes: "Jasmine, bergamot, stone fruit.", process: "Washed", altitude: "1,900–2,200m", roastLevel: "Light", glyph: "sprig",
  },
  huila: {
    origin: "Colombia · Washed", objClass: "bg-obj-2", bagLabel: "Colombia\nHuila",
    notes: "Red apple, caramel, cocoa.", process: "Washed", altitude: "1,600–1,900m", roastLevel: "Medium", glyph: "mountain",
  },
  "old-growth": {
    origin: "House Blend", objClass: "bg-obj-3", bagLabel: "Old Growth\nBlend",
    notes: "Dark chocolate, molasses, walnut.", process: "Blend", altitude: "Various", roastLevel: "Dark", glyph: "blend",
  },
  antigua: {
    origin: "Guatemala · Washed", objClass: "bg-obj-1", bagLabel: "Guatemala\nAntigua",
    notes: "Cocoa nib, brown sugar, orange.", process: "Washed", altitude: "1,500–1,700m", roastLevel: "Medium", glyph: "volcano",
  },
  "marine-layer": {
    origin: "House Blend", objClass: "bg-obj-2", bagLabel: "Marine Layer\nBlend",
    notes: "Toffee, almond, soft citrus.", process: "Blend", altitude: "Various", roastLevel: "Medium", glyph: "water",
  },
  sidama: {
    origin: "Ethiopia · Natural", objClass: "bg-obj-3", bagLabel: "Ethiopia\nSidama",
    notes: "Blueberry, cocoa, sweet wine.", process: "Natural", altitude: "1,800–2,100m", roastLevel: "Light", glyph: "fruit",
  },
};

const FALLBACK: Presentation = {
  origin: "Single Origin", objClass: "bg-obj-1", bagLabel: "Fern &\nFog",
  notes: "", process: "—", altitude: "—", roastLevel: "Medium", glyph: "sprig",
};

export function getPresentation(handle: string): Presentation {
  return presentation[handle] ?? FALLBACK;
}

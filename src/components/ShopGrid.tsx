"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import ProductCard from "./ProductCard";

const roasts = ["All", "Light", "Medium", "Dark"] as const;
const kinds = ["All", "Single Origin", "Blend"] as const;

export default function ShopGrid({ products }: { products: Product[] }) {
  const [roast, setRoast] = useState<(typeof roasts)[number]>("All");
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");

  const filtered = products.filter(
    (p) =>
      (roast === "All" || p.roastLevel === roast) &&
      (kind === "All" || p.kind === kind)
  );

  return (
    <section className="px-s2 pb-s9 pt-s5 md:px-s7 md:pt-s7">
      <div className="mb-s5">
        <h1 className="mb-s2 font-display text-story-head font-light text-ink">
          All coffee
        </h1>
        <p className="max-w-measure font-body italic text-graphite">
          Roasted to order in Southeast Portland. Six coffees on the bench right now.
        </p>
      </div>

      <div className="mb-s5 flex flex-wrap gap-s4 border-y border-rule py-s2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-mono-foot uppercase text-graphite">
            Roast
          </span>
          {roasts.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoast(r)}
              className={`font-mono text-mono-tight uppercase transition-colors duration-200 ${
                r === roast ? "text-ink" : "text-graphite hover:text-ink"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-mono-foot uppercase text-graphite">
            Type
          </span>
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`font-mono text-mono-tight uppercase transition-colors duration-200 ${
                k === kind ? "text-ink" : "text-graphite hover:text-ink"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="font-body italic text-graphite">
          Nothing matches that combination.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-s2 md:grid-cols-3 md:gap-s5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}

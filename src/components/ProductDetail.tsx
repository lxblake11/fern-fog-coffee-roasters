"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import Image from "next/image";
import type { Product } from "@/lib/products";

export default function ProductDetail({ product }: { product: Product }) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [grind, setGrind] = useState(product.grinds[0]);
  const [added, setAdded] = useState(false);

  const [line1, line2] = product.bagLabel.split("\n");
  const size = product.sizes[sizeIdx]?.label ?? "250g";

  // Resolve selected size+grind → variant from Medusa data
  const selectedVariant = product.variants.find(
    (v) => v.size === size && v.grind === grind
  );
  const price = selectedVariant?.price ?? product.price + (product.sizes[sizeIdx]?.priceModifier ?? 0);

  const { add, isLoading } = useCart();

  async function handleAdd() {
    if (!selectedVariant) return;
    await add({
      variantId: selectedVariant.id,
      productId: product.id,
      name: product.name,
      size,
      grind,
      price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  }

  return (
    <article className="grid grid-cols-1 gap-s5 px-s2 pb-s9 pt-s5 md:grid-cols-2 md:gap-s7 md:px-s7 md:pt-s7">
      <div className="flex aspect-[4/5] items-center justify-center border border-rule bg-paper">
        {product.image ? (
          <div className="relative h-full w-full">
            <Image
              src={product.image}
              alt={`${product.name} — ${product.origin}`}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        ) : (
          <div className={`flex h-full w-full items-center justify-center ${product.objClass}`}>
            <div className="flex aspect-[3/4.2] w-[42%] items-center justify-center border border-rule bg-bone text-center">
              <span className="px-2 font-display text-card-name italic leading-[1.15] text-ink">
                {line1}<br />{line2}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <p className="mb-2 font-mono text-mono uppercase text-graphite">{product.origin}</p>
        <h1 className="mb-s2 font-display text-story-head font-light text-ink">{product.name}</h1>
        <p className="mb-s4 max-w-measure font-body italic text-graphite">{product.notes}</p>

        <dl className="mb-s4 grid grid-cols-3 gap-s2 border-y border-rule py-s2">
          <div><dt className="font-mono text-mono-foot uppercase text-graphite">Process</dt><dd className="mt-1 font-body text-ink">{product.process}</dd></div>
          <div><dt className="font-mono text-mono-foot uppercase text-graphite">Altitude</dt><dd className="mt-1 font-body text-ink">{product.altitude}</dd></div>
          <div><dt className="font-mono text-mono-foot uppercase text-graphite">Roast</dt><dd className="mt-1 font-body text-ink">{product.roastLevel}</dd></div>
        </dl>

        <div className="mb-s4">
          <span className="mb-2 block font-mono text-mono uppercase text-graphite">Size</span>
          <div className="flex gap-2">
            {product.sizes.map((s, i) => (
              <button key={s.label} type="button" onClick={() => setSizeIdx(i)}
                className={`border px-s2 py-2 font-mono text-mono-tight uppercase transition-colors duration-200 ${
                  i === sizeIdx ? "border-ink bg-ink text-bone" : "border-rule bg-transparent text-ink hover:border-ink"
                }`}>{s.label}</button>
            ))}
          </div>
        </div>

        <div className="mb-s4">
          <span className="mb-2 block font-mono text-mono uppercase text-graphite">Grind</span>
          <div className="flex flex-wrap gap-2">
            {product.grinds.map((g) => (
              <button key={g} type="button" onClick={() => setGrind(g)}
                className={`border px-s2 py-2 font-mono text-mono-tight uppercase transition-colors duration-200 ${
                  g === grind ? "border-ink bg-ink text-bone" : "border-rule bg-transparent text-ink hover:border-ink"
                }`}>{g}</button>
            ))}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-rule pt-s2">
          <span className="font-display text-story-head text-ink">${price}</span>
          <button type="button" onClick={handleAdd}
            disabled={isLoading || !selectedVariant}
            className="border border-ink px-s4 py-3 font-mono text-mono-tight uppercase text-ink transition-colors duration-200 hover:bg-ink hover:text-bone disabled:opacity-40">
            {added ? "Added" : isLoading ? "Adding…" : "Add to bag"}
          </button>
        </div>

        <p className="mt-s4 max-w-measure font-body text-notes text-graphite">{product.story}</p>
      </div>
    </article>
  );
}

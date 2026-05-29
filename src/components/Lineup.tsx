import { getProducts } from "@/lib/medusa";
import ProductCard from "./ProductCard";

export default async function Lineup() {
  return (
    <section id="lineup" className="px-s2 pb-s9 md:px-s7">
      <div className="mb-s5 flex items-baseline justify-between">
        <h2 className="font-display text-sec-head font-light text-ink">
          The coffee
        </h2>
        <a
          href="/shop"
          className="border-b border-roast pb-[2px] font-mono text-mono-tight uppercase text-graphite transition-colors duration-250 hover:text-ink"
        >
          All coffee
        </a>
      </div>
      <div className="fade-in grid grid-cols-1 gap-s2 md:grid-cols-3 md:gap-s5">
        {(await getProducts()).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

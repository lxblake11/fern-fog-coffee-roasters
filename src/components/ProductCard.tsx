import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import BatchStamp from "@/components/svg/BatchStamp";

export default function ProductCard({ product }: { product: Product }) {
  const [line1, line2] = product.bagLabel.split("\n");

  return (
    <Link href={`/products/${product.handle}`} className="block">
      <article className="group cursor-pointer">
        <div className="relative mb-[1.4rem] flex aspect-[4/5] items-center justify-center border border-rule bg-paper">
          <BatchStamp className="pointer-events-none absolute right-3 top-3 z-10 h-14 w-14 text-ink opacity-[0.18] transition-opacity duration-300 group-hover:opacity-[0.28]" />

          {product.image ? (
            <div className="relative h-full w-full transition-opacity duration-[400ms] group-hover:opacity-[0.72]">
              <Image
                src={product.image}
                alt={`${product.name} — ${product.origin}`}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center transition-opacity duration-[400ms] group-hover:opacity-[0.72] ${product.objClass}`}
            >
              <div className="flex aspect-[3/4.2] w-[46%] items-center justify-center border border-rule bg-bone text-center">
                <span className="px-2 font-display text-obj-name italic leading-[1.15] text-ink">
                  {line1}
                  <br />
                  {line2}
                </span>
              </div>
            </div>
          )}
        </div>

        <div>
          <p className="mb-2 font-mono text-mono uppercase text-graphite">
            {product.origin}
          </p>
          <h3 className="mb-2 font-display text-card-name font-normal text-ink">
            {product.name}
          </h3>
          <p className="mb-s2 font-body text-notes italic text-graphite">
            {product.notes}
          </p>
          <div className="flex items-center justify-between border-t border-rule pt-4">
            <span className="font-display text-price text-ink">
              ${product.price}
            </span>
            <button
              type="button"
              data-add
              className="cursor-pointer border-none bg-transparent font-mono text-mono-tight uppercase text-ink opacity-[0.55] transition-opacity duration-200 group-hover:opacity-100"
            >
              Add
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}

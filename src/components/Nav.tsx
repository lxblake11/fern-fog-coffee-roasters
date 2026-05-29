"use client";

import { useCart } from "@/lib/cart-context";
import FernMark from "@/components/svg/FernMark";

export default function Nav() {
  const { count, open } = useCart();

  return (
    <nav className="sticky top-0 z-[100] flex items-center justify-between border-b border-rule bg-bone px-s2 py-[1.4rem] md:px-s7 md:py-[1.8rem]">
      <a
        href="/"
        className="flex items-center gap-3 font-display text-brand-mark font-normal text-ink"
      >
        <FernMark className="h-7 w-7 text-roast" />
        <span>
          Fern <span className="italic">&amp;</span> Fog
        </span>
      </a>

      <div className="flex items-center gap-s2 md:gap-[2.6rem]">
        <a
          href="/#lineup"
          className="hidden font-mono text-mono-tight uppercase text-graphite transition-colors duration-250 hover:text-ink md:inline"
        >
          Coffee
        </a>
        <a
          href="/#standing-order"
          className="hidden font-mono text-mono-tight uppercase text-graphite transition-colors duration-250 hover:text-ink md:inline"
        >
          Subscription
        </a>
        <a
          href="/#craft"
          className="hidden font-mono text-mono-tight uppercase text-graphite transition-colors duration-250 hover:text-ink md:inline"
        >
          Craft
        </a>
        <a
          href="#"
          className="hidden font-mono text-mono-tight uppercase text-graphite transition-colors duration-250 hover:text-ink md:inline"
        >
          Journal
        </a>
        <button
          type="button"
          onClick={open}
          aria-label="Open bag"
          className="flex cursor-pointer items-center gap-2 border-none bg-transparent font-mono text-mono-tight uppercase text-ink"
        >
          <span>Bag</span>
          <span className="text-graphite">{count}</span>
        </button>
      </div>
    </nav>
  );
}

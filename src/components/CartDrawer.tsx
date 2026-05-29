"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CartDrawer() {
  const { lines, subtotal, isOpen, close, remove, setQty } = useCart();

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-[300] bg-ink/20 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      />
      <aside
        className={`fixed right-0 top-0 z-[301] flex h-full w-full max-w-[420px] flex-col border-l border-rule bg-bone transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping bag"
      >
        <div className="flex items-center justify-between border-b border-rule px-s3 py-s2">
          <span className="font-mono text-mono uppercase text-ink">
            Your bag
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Close bag"
            className="font-mono text-mono-tight uppercase text-graphite transition-colors duration-200 hover:text-ink"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-s3 py-s2">
          {lines.length === 0 ? (
            <p className="mt-s4 font-body italic text-graphite">
              Your bag is empty.
            </p>
          ) : (
            <ul className="list-none">
              {lines.map((l) => (
                <li
                  key={l.key}
                  className="flex items-start justify-between gap-s2 border-b border-rule py-s2"
                >
                  <div>
                    <p className="font-display text-card-name font-normal text-ink">
                      {l.name}
                    </p>
                    <p className="mt-1 font-mono text-mono-foot uppercase text-graphite">
                      {l.size} &middot; {l.grind}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setQty(l.key, l.qty - 1)}
                        aria-label="Decrease quantity"
                        className="border border-rule px-2 font-mono text-ink transition-colors duration-200 hover:border-ink"
                      >
                        &minus;
                      </button>
                      <span className="font-body text-ink">{l.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(l.key, l.qty + 1)}
                        aria-label="Increase quantity"
                        className="border border-rule px-2 font-mono text-ink transition-colors duration-200 hover:border-ink"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-display text-price text-ink">
                      ${l.price * l.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => remove(l.key)}
                      className="font-mono text-mono-foot uppercase text-graphite transition-colors duration-200 hover:text-ink"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-rule px-s3 py-s2">
          <div className="mb-s2 flex items-center justify-between">
            <span className="font-mono text-mono uppercase text-graphite">
              Subtotal
            </span>
            <span className="font-display text-price text-ink">
              ${subtotal}
            </span>
          </div>
          <Link
            href="/checkout"
            onClick={close}
            aria-disabled={lines.length === 0}
            className={`block w-full border border-ink py-3 text-center font-mono text-mono-tight uppercase text-ink transition-colors duration-200 hover:bg-ink hover:text-bone ${
              lines.length === 0 ? "pointer-events-none opacity-40" : ""
            }`}
          >
            Checkout
          </Link>
        </div>
      </aside>
    </>
  );
}

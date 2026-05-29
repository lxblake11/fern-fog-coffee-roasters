"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import type { Product } from "@/lib/products";
import {
  createSubscription,
  type Cadence,
  type Subscription,
} from "@/lib/medusa-subscription";

const cadences: { id: Cadence; label: string; cycle: string }[] = [
  { id: "weekly", label: "Every week", cycle: "7 days" },
  { id: "fortnightly", label: "Every two weeks", cycle: "14 days" },
  { id: "monthly", label: "Every month", cycle: "30 days" },
];

export default function SubscribeForm({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const initialCadence = (params.get("cadence") as Cadence) || "fortnightly";

  const [coffeeIdx, setCoffeeIdx] = useState(0);
  const [size, setSize] = useState("250g");
  const [grind, setGrind] = useState("Whole bean");
  const [cadence, setCadence] = useState<Cadence>(initialCadence);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<Subscription | null>(null);

  const coffee = products[coffeeIdx];

  const selectedVariant = useMemo(
    () => coffee?.variants.find((v) => v.size === size && v.grind === grind),
    [coffee, size, grind]
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedVariant || !email) return;
    setSubmitting(true);
    setError(null);
    try {
      const sub = await createSubscription({
        customer_id: email,
        variant_id: selectedVariant.id,
        cadence,
      });
      setCreated(sub);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create subscription.");
    } finally {
      setSubmitting(false);
    }
  }

  if (created) {
    const nextDate = new Date(created.next_delivery_date).toLocaleDateString(
      "en-US",
      { month: "long", day: "numeric", year: "numeric" }
    );
    return (
      <div className="border border-rule bg-paper p-s4 text-center">
        <p className="mb-s2 font-mono text-mono uppercase text-graphite">
          Standing order placed
        </p>
        <h2 className="mb-s4 font-display text-story-head font-light text-ink">
          {coffee.name} on the way.
        </h2>
        <p className="mb-s2 font-body italic text-graphite">
          {cadences.find((c) => c.id === created.cadence)?.label}.
          First delivery: {nextDate}.
        </p>
        <p className="font-mono text-mono-foot uppercase text-graphite">
          Reference: {created.id}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-s5">
      {/* Coffee picker */}
      <section>
        <h2 className="mb-s2 font-mono text-mono uppercase text-graphite">
          1 · Choose your coffee
        </h2>
        <div className="grid grid-cols-2 gap-s2 md:grid-cols-3">
          {products.map((p, i) => (
            <button key={p.id} type="button" onClick={() => setCoffeeIdx(i)}
              className={`flex flex-col items-start border p-s2 text-left transition-colors duration-200 ${
                i === coffeeIdx ? "border-ink bg-paper" : "border-rule bg-bone hover:border-ink"
              }`}>
              <div className="relative mb-s2 aspect-[4/5] w-full bg-paper">
                {p.image && (
                  <Image src={p.image} alt={p.name} fill sizes="200px" className="object-cover" />
                )}
              </div>
              <p className="font-mono text-mono-foot uppercase text-graphite">{p.origin}</p>
              <h3 className="font-display text-card-name text-ink">{p.name}</h3>
            </button>
          ))}
        </div>
      </section>

      {/* Size + grind */}
      <section>
        <h2 className="mb-s2 font-mono text-mono uppercase text-graphite">
          2 · Size and grind
        </h2>
        <div className="mb-s3">
          <span className="mb-2 block font-mono text-mono-foot uppercase text-graphite">Size</span>
          <div className="flex gap-2">
            {coffee.sizes.map((s) => (
              <button key={s.label} type="button" onClick={() => setSize(s.label)}
                className={`border px-s2 py-2 font-mono text-mono-tight uppercase ${
                  s.label === size ? "border-ink bg-ink text-bone" : "border-rule text-ink hover:border-ink"
                }`}>{s.label}</button>
            ))}
          </div>
        </div>
        <div>
          <span className="mb-2 block font-mono text-mono-foot uppercase text-graphite">Grind</span>
          <div className="flex flex-wrap gap-2">
            {coffee.grinds.map((g) => (
              <button key={g} type="button" onClick={() => setGrind(g)}
                className={`border px-s2 py-2 font-mono text-mono-tight uppercase ${
                  g === grind ? "border-ink bg-ink text-bone" : "border-rule text-ink hover:border-ink"
                }`}>{g}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Cadence */}
      <section>
        <h2 className="mb-s2 font-mono text-mono uppercase text-graphite">
          3 · Cadence
        </h2>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {cadences.map((c) => (
            <button key={c.id} type="button" onClick={() => setCadence(c.id)}
              className={`flex items-center justify-between border p-s2 text-left transition-colors duration-200 ${
                c.id === cadence ? "border-ink" : "border-rule hover:border-ink"
              }`}>
              <div>
                <p className="font-body text-ink">{c.label}</p>
                <p className="font-mono text-mono-foot uppercase text-graphite">{c.cycle}</p>
              </div>
              <span className={`h-[11px] w-[11px] rounded-full border ${
                c.id === cadence ? "border-roast bg-roast" : "border-graphite"
              }`} />
            </button>
          ))}
        </div>
      </section>

      {/* Email */}
      <section>
        <h2 className="mb-s2 font-mono text-mono uppercase text-graphite">
          4 · Email
        </h2>
        <input required type="email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full border border-rule bg-bone px-s2 py-2 font-body text-ink focus:border-ink focus:outline-none" />
      </section>

      {error && (
        <div className="border border-rule bg-paper p-s2 font-body text-notes text-ink">
          {error}
        </div>
      )}

      <button type="submit" disabled={!selectedVariant || !email || submitting}
        className="border border-ink py-3 font-mono text-mono-tight uppercase text-ink hover:bg-ink hover:text-bone disabled:opacity-40">
        {submitting ? "Placing…" : "Place standing order"}
      </button>
    </form>
  );
}

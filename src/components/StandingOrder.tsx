"use client";

import { useState } from "react";
import RoastCurve from "@/components/svg/RoastCurve";

type Cadence = {
  id: string;
  label: string;
  nextDelivery: string;
};

const cadences: Cadence[] = [
  { id: "weekly", label: "Every week", nextDelivery: "June 4" },
  { id: "fortnightly", label: "Every two weeks", nextDelivery: "June 11" },
  { id: "monthly", label: "Every month", nextDelivery: "June 27" },
];

const features = [
  "Roasted the morning it ships",
  "Weekly, fortnightly, or monthly",
  "Rotate origins or hold a favourite",
  "Pause or skip at any time",
];

export default function StandingOrder() {
  const [selected, setSelected] = useState("fortnightly");

  const active =
    cadences.find((c) => c.id === selected) ?? cadences[1];

  return (
    <section
      id="standing-order"
      className="grid grid-cols-1 items-start gap-s4 px-s2 py-s9 md:grid-cols-2 md:gap-s7 md:px-s7"
    >
      <div className="so-head">
        <p className="mb-s4 font-mono text-mono uppercase text-graphite">
          The Standing Order
        </p>
        <h2 className="mt-s2 max-w-[18ch] font-display text-so-head font-light leading-[1.2] text-ink">
          Choose a roast. Set a cadence. That is all the subscription is.
        </h2>
      </div>

      <div className="so-body">
        <ul className="list-none">
          {features.map((f) => (
            <li
              key={f}
              className="border-b border-rule py-[0.9rem] text-graphite"
            >
              {f}
            </li>
          ))}
        </ul>

        <div className="relative mt-s4 overflow-hidden border border-rule bg-paper p-s3">
          <RoastCurve className="pointer-events-none absolute bottom-4 right-4 h-28 w-48 text-roast opacity-20" />

          <span className="relative mb-[1.4rem] block font-mono text-mono uppercase text-graphite">
            Cadence
          </span>

          {cadences.map((c) => {
            const isOn = c.id === selected;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelected(c.id)}
                className="relative flex w-full cursor-pointer items-center justify-between border-none border-b border-rule bg-transparent py-[0.9rem] text-left font-body text-ink"
              >
                <span>{c.label}</span>
                <span
                  className={`h-[11px] w-[11px] flex-shrink-0 rounded-full border transition-colors duration-200 ${
                    isOn
                      ? "border-roast bg-roast"
                      : "border-graphite bg-transparent"
                  }`}
                />
              </button>
            );
          })}

          <div className="relative flex items-center justify-between pt-[1.1rem] text-notes text-graphite">
            <span>Next delivery</span>
            <span className="font-display italic text-ink">
              {active.nextDelivery}
            </span>
          </div>

          <a
            href={`/subscribe?cadence=${selected}`}
            className="relative mt-[1.6rem] inline-block border border-ink px-[1.8rem] py-[0.85rem] font-mono text-mono-tight uppercase text-ink transition-colors duration-200 hover:bg-ink hover:text-bone"
          >
            Build subscription
          </a>
        </div>
      </div>
    </section>
  );
}

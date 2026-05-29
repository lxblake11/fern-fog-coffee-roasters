import FernMark from "@/components/svg/FernMark";

const columns = [
  {
    heading: "Shop",
    links: ["All coffee", "Single origin", "Blends", "Subscription"],
  },
  {
    heading: "Company",
    links: ["Craft", "Journal", "Wholesale", "Roastery"],
  },
  {
    heading: "Support",
    links: ["Shipping", "Brew guides", "Contact", "Account"],
  },
];

export default function Footer() {
  return (
    <footer className="mt-s3 border-t border-rule px-s2 pb-s4 pt-s7 md:px-s7">
      <div className="mb-[3.5rem] flex flex-col justify-between gap-s3 md:flex-row md:gap-s5">
        <div className="flex items-center gap-3 font-display text-foot-brand text-ink">
          <FernMark className="h-8 w-8 text-roast" />
          <span>
            Fern <span className="italic">&amp;</span> Fog
          </span>
        </div>
        <div className="flex flex-wrap gap-s4 md:gap-s7">
          {columns.map((col) => (
            <div key={col.heading} className="foot-col">
              <h4 className="mb-4 font-mono text-mono-foot uppercase text-graphite">
                {col.heading}
              </h4>
              {col.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block py-[0.3rem] text-[0.92rem] text-ink transition-colors duration-200 hover:text-roast"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-between border-t border-rule pt-s2">
        <span className="font-mono text-mono-foot uppercase tracking-[0.1em] text-graphite">
          &copy; 2026 Fern &amp; Fog Coffee Roasters
        </span>
        <span className="font-mono text-mono-foot uppercase tracking-[0.1em] text-graphite">
          Portland &middot; Oregon
        </span>
      </div>
    </footer>
  );
}

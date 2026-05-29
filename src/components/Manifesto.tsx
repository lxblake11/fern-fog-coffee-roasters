import FogLines from "@/components/svg/FogLines";
import HeroField from "@/components/svg/HeroField";

export default function Manifesto() {
  return (
    <header
      id="top"
      className="relative max-w-manifesto overflow-hidden px-s2 pb-s12 pt-s9 md:px-s7 md:pb-[7rem] md:pt-s16"
    >
      <HeroField className="pointer-events-none absolute right-[-18vw] top-[2.5rem] h-[520px] w-[78vw] text-roast opacity-45" />
      <FogLines className="pointer-events-none absolute right-[-8%] top-[18%] h-[220px] w-[70vw] text-roast opacity-35" />

      <p className="relative mb-s4 font-mono text-mono uppercase text-graphite">
        Portland, Oregon
      </p>
      <p className="relative max-w-measure font-body text-manifesto text-ink">
        Fern &amp; Fog roast coffee in Southeast Portland.
        <br />
        Small batches, certified organic, shipped the day they&apos;re roasted.
        <br />
        We do not roast more than we can ship. We never have.
      </p>
    </header>
  );
}

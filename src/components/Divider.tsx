import OrnamentalRule from "@/components/svg/OrnamentalRule";

export default function Divider() {
  return (
    <div className="mx-s2 py-s2 md:mx-s7" aria-hidden="true">
      <OrnamentalRule className="h-7 w-full text-rule" />
    </div>
  );
}

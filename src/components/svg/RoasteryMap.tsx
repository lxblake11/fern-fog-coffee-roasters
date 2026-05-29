export default function RoasteryMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 300"
      aria-hidden="true"
      className={className}
      fill="none"
      preserveAspectRatio="none"
    >
      {[48, 96, 154, 210, 278, 344, 420].map((x) => (
        <path key={x} d={`M${x} -20V330`} stroke="currentColor" strokeWidth="0.8" opacity="0.28" />
      ))}
      {[40, 86, 132, 194, 250].map((y) => (
        <path key={y} d={`M-20 ${y}H540`} stroke="currentColor" strokeWidth="0.8" opacity="0.28" />
      ))}
      <path d="M72 250C142 176 210 180 274 214C340 248 402 218 468 128" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
      <circle cx="344" cy="194" r="28" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path d="M344 154v80M304 194h80" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
      <circle cx="344" cy="194" r="4" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

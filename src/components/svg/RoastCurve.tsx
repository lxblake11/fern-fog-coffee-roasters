export default function RoastCurve({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 150"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path d="M20 124H240" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
      <path d="M20 24V124" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
      {[58, 96, 134, 172, 210].map((x) => (
        <path key={x} d={`M${x} 120v8`} stroke="currentColor" strokeWidth="0.7" opacity="0.28" />
      ))}
      {[44, 68, 92].map((y) => (
        <path key={y} d={`M16 ${y}h8`} stroke="currentColor" strokeWidth="0.7" opacity="0.28" />
      ))}
      <path
        d="M24 116C54 111 68 97 86 76C111 47 142 28 176 44C208 59 222 90 238 116"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 116C72 112 116 104 156 82C183 67 211 69 238 90"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.35"
      />
      <circle cx="176" cy="44" r="3" fill="currentColor" opacity="0.55" />
      <path d="M170 32h12M176 26v12" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
    </svg>
  );
}

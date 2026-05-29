export default function FogLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 220"
      aria-hidden="true"
      className={className}
      fill="none"
      preserveAspectRatio="none"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`
            M -40 ${45 + i * 32}
            C 120 ${10 + i * 28}, 220 ${90 + i * 20}, 360 ${48 + i * 28}
            S 620 ${18 + i * 35}, 760 ${60 + i * 24}
            S 960 ${88 + i * 12}, 1020 ${48 + i * 32}
          `}
          stroke="currentColor"
          strokeWidth="1"
          opacity={0.18 - i * 0.018}
        />
      ))}
    </svg>
  );
}

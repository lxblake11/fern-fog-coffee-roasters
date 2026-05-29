export default function HeroField({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 620"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M408 42c120 44 210 150 224 270 15 132-65 238-183 268-125 32-261-24-326-133-63-105-46-241 43-324C229 64 320 10 408 42Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.22"
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`
            M ${150 + i * 26} ${380 - i * 42}
            C ${220 + i * 20} ${250 - i * 26}, ${342 + i * 18} ${180 + i * 12}, ${466 - i * 12} ${228 + i * 22}
            C ${570 - i * 14} ${270 + i * 28}, ${570 - i * 24} ${430 - i * 12}, ${448 - i * 8} ${484 - i * 10}
            C ${340 - i * 12} ${532 - i * 8}, ${218 + i * 8} ${486 - i * 16}, ${150 + i * 26} ${380 - i * 42}
          `}
          stroke="currentColor"
          strokeWidth="0.9"
          opacity={0.24 - i * 0.025}
        />
      ))}
      <path
        d="M478 132c-28 72-24 150 18 236"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.28"
      />
      <path
        d="M498 182c28-18 52-22 82-10M490 232c34-11 72-7 108 12M492 284c38 3 70 18 94 45M508 342c31 15 53 37 66 66"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.24"
      />
      <path
        d="M470 198c-30-23-62-32-96-24M466 256c-44-12-81-7-112 14M472 318c-38 8-68 28-90 60"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.2"
      />
    </svg>
  );
}

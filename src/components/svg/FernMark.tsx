export default function FernMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M32 56C31 43 32 28 38 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[
        [35, 18, 49, 12],
        [34, 23, 50, 22],
        [33, 28, 48, 32],
        [32, 33, 45, 41],
        [31, 20, 20, 13],
        [31, 26, 16, 24],
        [31, 32, 17, 37],
        [31, 38, 21, 48],
      ].map(([x1, y1, x2, y2], i) => (
        <path
          key={i}
          d={`M${x1} ${y1} C${(x1 + x2) / 2} ${y1 - 3}, ${x2 - 2} ${y2}, ${x2} ${y2}`}
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

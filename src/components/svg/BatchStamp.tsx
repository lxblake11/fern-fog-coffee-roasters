export default function BatchStamp({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <circle cx="60" cy="60" r="48" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="60"
        cy="60"
        r="38"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.6"
      />
      <path
        d="M42 65c8-18 22-18 36 0M47 75c7 7 19 7 26 0"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M39 42h42M43 87h34"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export default function OrnamentalRule({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 28"
      aria-hidden="true"
      className={className}
      fill="none"
      preserveAspectRatio="none"
    >
      <path d="M0 14H548" stroke="currentColor" strokeWidth="1" />
      <path d="M652 14H1200" stroke="currentColor" strokeWidth="1" />
      <path
        d="M586 14c10-13 20-13 30 0-10 13-20 13-30 0Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M566 14h12M622 14h12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

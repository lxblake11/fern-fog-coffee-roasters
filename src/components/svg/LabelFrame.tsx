export default function LabelFrame({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 760"
      aria-hidden="true"
      className={className}
      fill="none"
      preserveAspectRatio="none"
    >
      <path d="M28 28h112M28 28v112M572 28H460M572 28v112M28 732h112M28 732V620M572 732H460M572 732V620" stroke="currentColor" strokeWidth="1.2" />
      <path d="M72 96h456M72 664h456" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <path d="M96 72v616M504 72v616" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
      <circle cx="300" cy="96" r="26" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
      <path d="M282 96h36M300 78v36" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
      <path d="M244 680h112" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
    </svg>
  );
}

type GlyphType = "sprig" | "mountain" | "volcano" | "blend" | "fruit" | "water";

export default function ProductGlyph({
  type,
  className = "",
}: {
  type?: GlyphType;
  className?: string;
}) {
  const glyph = type ?? "sprig";

  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      {glyph === "sprig" && (
        <>
          <path d="M48 82C47 60 52 38 61 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M54 34c14-8 22-8 30-2M51 46c17-5 27-2 34 8M49 58c13 4 22 12 27 24M50 38c-14-9-25-11-35-4M48 51c-15-3-27 1-36 12M47 64c-12 6-20 15-24 27" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </>
      )}

      {glyph === "mountain" && (
        <>
          <path d="M8 72l22-34 13 18 19-31 26 47H8Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M24 72c13-10 26-10 39 0M15 82c20-10 43-10 66 0" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
        </>
      )}

      {glyph === "volcano" && (
        <>
          <path d="M12 76l24-40 12 10 13-10 23 40H12Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M39 28c-5-9 1-14 9-18 7 7 8 13 1 20M56 25c7-4 13-3 18 4" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.75" />
          <path d="M23 78c18 7 34 7 50 0" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
        </>
      )}

      {glyph === "blend" && (
        <>
          <circle cx="38" cy="48" r="22" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="58" cy="48" r="22" stroke="currentColor" strokeWidth="1.1" />
          <path d="M48 26c9 10 9 34 0 44M48 26c-9 10-9 34 0 44" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
        </>
      )}

      {glyph === "fruit" && (
        <>
          <path d="M46 28c-18 3-28 17-24 34 4 18 23 27 39 18 14-8 18-28 9-42-5-8-13-12-24-10Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M51 27c3-9 10-13 21-12-2 10-9 15-21 12ZM46 30c-3-8-9-13-18-15" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          <circle cx="38" cy="54" r="2" fill="currentColor" opacity="0.55" />
          <circle cx="53" cy="62" r="2" fill="currentColor" opacity="0.45" />
        </>
      )}

      {glyph === "water" && (
        <>
          <path d="M18 40c10-9 20-9 30 0s20 9 30 0M18 55c10-9 20-9 30 0s20 9 30 0M18 70c10-9 20-9 30 0s20 9 30 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M48 13c11 13 17 24 17 34 0 11-7 18-17 18s-17-7-17-18c0-10 6-21 17-34Z" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        </>
      )}
    </svg>
  );
}

export function CardSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="mb-[1.4rem] aspect-[4/5] border border-rule bg-paper" />
      <div className="mb-2 h-[0.66rem] w-1/3 bg-paper" />
      <div className="mb-2 h-[1.5rem] w-2/3 bg-paper" />
      <div className="mb-s2 h-[0.96rem] w-1/2 bg-paper" />
      <div className="flex items-center justify-between border-t border-rule pt-4">
        <div className="h-[1.2rem] w-12 bg-paper" />
        <div className="h-[0.66rem] w-10 bg-paper" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-s2 md:grid-cols-3 md:gap-s5">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

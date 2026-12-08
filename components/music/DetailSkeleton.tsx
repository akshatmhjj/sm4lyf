/** Placeholder shaped like an album/song hero, shown for a beat while a detail page streams in. */
export function DetailSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="grid gap-8 px-4 pt-10 pb-12 sm:px-8 md:grid-cols-[minmax(0,380px)_1fr] md:items-end md:gap-12 md:pt-16">
        <div className="aspect-square w-full max-w-[380px] bg-white/[0.06]" />
        <div className="space-y-4">
          <div className="h-3 w-48 bg-white/[0.08]" />
          <div className="h-20 w-3/4 bg-white/[0.08] md:h-28" />
          <div className="h-4 w-1/2 bg-white/[0.06]" />
          <div className="flex gap-3 pt-4">
            <div className="h-12 w-44 bg-white/[0.08]" />
            <div className="h-12 w-28 bg-white/[0.05]" />
          </div>
        </div>
      </div>
      <div className="space-y-3 px-4 sm:px-8">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-12 bg-white/[0.04]" />
        ))}
      </div>
    </div>
  );
}

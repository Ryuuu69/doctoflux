import { CardSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar skeleton */}
      <div className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-border-light px-5 py-3">
        <Skeleton className="h-6 w-32" />
      </div>

      <div className="px-5 pt-4 space-y-6 max-w-2xl mx-auto pb-24">
        {/* Search skeleton */}
        <Skeleton className="h-12 w-full rounded-[var(--radius-input)]" />

        {/* Section title */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>

        {/* Filter chips skeleton */}
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-20 rounded-full shrink-0" />
          ))}
        </div>

        {/* Card skeletons */}
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

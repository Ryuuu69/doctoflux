import { Skeleton } from "@/components/ui/skeleton";

export default function MapLoading() {
  return (
    <div className="h-screen relative bg-background">
      {/* Map area skeleton */}
      <Skeleton className="absolute inset-0 rounded-none" />

      {/* Floating search skeleton */}
      <div className="absolute top-4 left-4 right-4 z-20">
        <Skeleton className="h-12 w-full rounded-[var(--radius-input)]" />
      </div>

      {/* Floating chips skeleton */}
      <div className="absolute top-[72px] left-4 right-4 z-20 flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-20 rounded-full shrink-0" />
        ))}
      </div>
    </div>
  );
}

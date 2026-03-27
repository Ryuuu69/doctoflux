import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn("animate-shimmer rounded-[var(--radius-card)]", className)}
      {...props}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-surface rounded-[var(--radius-card)] shadow-card border border-border-light p-5 space-y-3">
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <div className="flex items-center gap-4">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="flex items-center justify-between pt-1">
        <Skeleton className="h-2 w-full rounded-full" />
      </div>
      <Skeleton className="h-10 w-full rounded-[var(--radius-button)]" />
    </div>
  );
}

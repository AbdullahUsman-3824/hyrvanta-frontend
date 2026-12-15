import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";

export interface CardSkeletonProps {
  count?: number;
  className?: string;
  itemClassName?: string;
  label?: string;
}

export function CardSkeleton({
  count = 1,
  className,
  itemClassName,
  label = "Loading summary...",
}: CardSkeletonProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className={cn("grid gap-4", className)}
      style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: Math.max(1, count) }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className={cn(
            "rounded-xl border border-slate/10 bg-white p-5",
            itemClassName,
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 space-y-2.5">
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-7 w-2/3" />
              <Skeleton className="h-3 w-2/5" />
            </div>
            <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardSkeleton;

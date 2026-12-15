import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";

export interface ProfileSkeletonProps {
  className?: string;
  sections?: number;
  label?: string;
}

export function ProfileSkeleton({
  className,
  sections = 2,
  label = "Loading profile...",
}: ProfileSkeletonProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className={cn("space-y-6", className)}
    >
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="space-y-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <Skeleton className="h-20 w-20 shrink-0 rounded-full" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-6 w-1/3 max-w-xs" />
            <Skeleton className="h-4 w-1/2 max-w-sm" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
          </div>
        </div>

        {Array.from({ length: Math.max(0, sections) }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 border-t border-slate/10 pt-5"
          >
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfileSkeleton;

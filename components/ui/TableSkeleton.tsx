import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";

export interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  showHeader?: boolean;
  className?: string;
  label?: string;
}

const cellWidths = [
  "w-3/4",
  "w-1/2",
  "w-2/3",
  "w-2/5",
  "w-3/5",
  "w-1/3",
];

export function TableSkeleton({
  rows = 6,
  columns = 5,
  showHeader = true,
  className,
  label = "Loading table data...",
}: TableSkeletonProps) {
  const columnList = Array.from({ length: Math.max(1, columns) });
  const rowList = Array.from({ length: Math.max(1, rows) });

  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className={cn(
        "w-full overflow-hidden rounded-xl border border-slate/10 bg-white",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      {showHeader && (
        <div
          aria-hidden="true"
          className="flex items-center gap-4 border-b border-slate/10 bg-surface/70 px-5 py-3"
        >
          {columnList.map((_, index) => (
            <Skeleton key={index} className="h-3 flex-1" />
          ))}
        </div>
      )}
      <div aria-hidden="true" className="divide-y divide-slate/10">
        {rowList.map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex items-center gap-4 px-5 py-4"
          >
            {columnList.map((_, colIndex) => (
              <Skeleton
                key={colIndex}
                className={cn(
                  "h-4 flex-1",
                  cellWidths[(rowIndex + colIndex) % cellWidths.length],
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TableSkeleton;

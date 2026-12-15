import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md";
  className?: string;
  barClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  size = "md",
  className,
  barClassName,
}: ProgressBarProps) {
  const numericValue =
    typeof value === "number" && !Number.isNaN(value) ? value : undefined;
  const isIndeterminate = numericValue === undefined;
  const safeMax = max > 0 ? max : 100;
  const clampedValue =
    numericValue === undefined
      ? 0
      : Math.min(Math.max(numericValue, 0), safeMax);
  const percentage = isIndeterminate ? 0 : (clampedValue / safeMax) * 100;

  return (
    <div
      role="progressbar"
      aria-busy={isIndeterminate || undefined}
      aria-label={label ?? "Progress"}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={isIndeterminate ? undefined : Math.round(clampedValue)}
      className={cn("w-full", className)}
    >
      {(label || (showValue && !isIndeterminate)) && (
        <div className="mb-1.5 flex items-center justify-between gap-3 text-xs text-slate">
          {label && <span className="font-medium text-midnight">{label}</span>}
          {showValue && !isIndeterminate && (
            <span>{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full overflow-hidden rounded-full bg-slate/15",
          size === "sm" ? "h-1.5" : "h-2.5",
        )}
      >
        {isIndeterminate ? (
          <div
            className={cn(
              "progress-indeterminate h-full w-1/3 rounded-full bg-primary-dark",
              barClassName,
            )}
          />
        ) : (
          <div
            className={cn(
              "h-full rounded-full bg-primary-dark transition-[width] duration-300 ease-out",
              barClassName,
            )}
            style={{ width: `${percentage}%` }}
          />
        )}
      </div>
    </div>
  );
}

export default ProgressBar;

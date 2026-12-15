import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-2",
  lg: "h-8 w-8 border-[3px]",
  xl: "h-12 w-12 border-4",
} as const;

export type SpinnerSize = keyof typeof sizeClasses;

export interface SpinnerProps {
  size?: SpinnerSize;
  className?: string;
  label?: string;
  decorative?: boolean;
}

export function Spinner({
  size = "md",
  className,
  label = "Loading...",
  decorative = false,
}: SpinnerProps) {
  const circle = (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block shrink-0 animate-spin rounded-full border-current border-t-transparent motion-reduce:animate-none",
        sizeClasses[size],
        className,
      )}
    />
  );

  if (decorative) return circle;

  return (
    <span role="status" aria-live="polite" className="inline-flex items-center">
      {circle}
      <span className="sr-only">{label}</span>
    </span>
  );
}

export default Spinner;

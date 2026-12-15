import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.ComponentProps<"div"> {
  className?: string;
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md bg-slate/15 motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export default Skeleton;

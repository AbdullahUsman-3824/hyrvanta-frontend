import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/Spinner";

export interface PageLoaderProps {
  label?: string;
  description?: string;
  className?: string;
  fullScreen?: boolean;
}

export function PageLoader({
  label = "Loading...",
  description,
  className,
  fullScreen = true,
}: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className={cn(
        "flex w-full flex-col items-center justify-center gap-3 px-6 py-16 text-center",
        fullScreen && "min-h-screen",
        className,
      )}
    >
      <Spinner size="lg" className="text-primary-dark" decorative />
      <div className="space-y-1">
        <p className="text-sm font-medium text-midnight">{label}</p>
        {description && (
          <p className="text-xs text-slate">{description}</p>
        )}
      </div>
    </div>
  );
}

export default PageLoader;

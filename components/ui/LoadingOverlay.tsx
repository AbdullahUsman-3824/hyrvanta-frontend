import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/Spinner";

export interface LoadingOverlayProps {
  loading: boolean;
  children: ReactNode;
  label?: string;
  className?: string;
  overlayClassName?: string;
}

export function LoadingOverlay({
  loading,
  children,
  label = "Refreshing...",
  className,
  overlayClassName,
}: LoadingOverlayProps) {
  return (
    <div
      aria-busy={loading || undefined}
      className={cn("relative", className)}
    >
      {children}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 rounded-[inherit] bg-white/65 backdrop-blur-[1px]",
            overlayClassName,
          )}
        >
          <Spinner size="md" className="text-primary-dark" decorative />
          <span className="text-xs font-medium text-slate">{label}</span>
        </div>
      )}
    </div>
  );
}

export default LoadingOverlay;

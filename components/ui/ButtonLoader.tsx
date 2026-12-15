import { cn } from "@/lib/utils";
import { Spinner, type SpinnerSize } from "@/components/ui/Spinner";

export interface ButtonLoaderProps {
  label?: string;
  size?: SpinnerSize;
  className?: string;
}

export function ButtonLoader({
  label,
  size = "sm",
  className,
}: ButtonLoaderProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Spinner size={size} decorative className="border-current" />
      {label && <span>{label}</span>}
    </span>
  );
}

export default ButtonLoader;

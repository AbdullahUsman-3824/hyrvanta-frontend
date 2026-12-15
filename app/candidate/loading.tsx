import { PageLoader } from "@/components/ui/PageLoader";

export default function CandidateLoading() {
  return (
    <PageLoader
      fullScreen={false}
      className="min-h-[60vh]"
      label="Loading page..."
    />
  );
}

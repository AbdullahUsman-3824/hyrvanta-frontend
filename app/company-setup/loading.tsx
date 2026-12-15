import { PageLoader } from "@/components/ui/PageLoader";

export default function CompanySetupLoading() {
  return (
    <PageLoader
      className="min-h-[70vh]"
      label="Loading setup..."
      description="Preparing your company workspace."
    />
  );
}

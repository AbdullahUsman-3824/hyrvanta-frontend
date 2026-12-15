import { Suspense } from "react";
import RecruiterApplicantsPage from "@/components/recruiter/applicants/RecruiterApplicantsPage";
import { TableSkeleton } from "@/components/ui/TableSkeleton";

function ApplicantsPageFallback() {
  return (
    <div className="min-h-screen bg-surface p-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header>
          <h1 className="font-syne text-2xl font-bold text-midnight">
            Applicants
          </h1>
          <p className="mt-1 text-sm text-slate">
            Pick a job to see its applicants
          </p>
        </header>
        <TableSkeleton rows={8} columns={6} label="Loading applicants..." />
      </div>
    </div>
  );
}

export default function ApplicantsPage() {
  return (
    <Suspense fallback={<ApplicantsPageFallback />}>
      <RecruiterApplicantsPage />
    </Suspense>
  );
}

import { Suspense } from "react";
import RecruiterApplicantsPage from "@/components/recruiter/applicants/RecruiterApplicantsPage";

export default function ApplicantsPage() {
  return (
    <Suspense fallback={null}>
      <RecruiterApplicantsPage />
    </Suspense>
  );
}

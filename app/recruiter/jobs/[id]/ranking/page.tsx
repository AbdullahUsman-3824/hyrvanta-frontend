import { redirect } from "next/navigation";

// Ranking lives on the applicants page, which sorts a job's applicants by AI rank.
export default async function JobRankingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/recruiter/applicants?jobId=${encodeURIComponent(id)}`);
}

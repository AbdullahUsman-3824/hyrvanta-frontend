import { redirect } from "next/navigation";

// Ranking lives on the applicants page, which sorts each job's applicants by AI rank.
export default function RankingPage() {
  redirect("/recruiter/applicants");
}

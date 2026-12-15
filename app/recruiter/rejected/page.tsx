import { redirect } from "next/navigation";

// Rejected candidates are the applicants list filtered to the Rejected status.
export default function RejectedPage() {
  redirect("/recruiter/applicants?status=REJECTED");
}

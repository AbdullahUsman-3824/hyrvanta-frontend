import { redirect } from "next/navigation";

// Interviews are booked by sending AI interview invites; manual scheduling has no backend yet.
export default function ScheduleInterviewPage() {
  redirect("/recruiter/interviews/invites");
}

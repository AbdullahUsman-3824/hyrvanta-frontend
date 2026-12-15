import type { ApplicationStatus, BackendJobStatus } from "@/types/job.types";

/* ─────────────────────────  Recruiter dashboard data  ───────────────────────── */

export interface DashboardStats {
  activeJobs: number;
  totalJobs: number;
  totalApplicants: number;
  newApplicantsToday: number;
  shortlisted: number;
  interviewing: number;
  hired: number;
  /** Average days from application to hire; null until someone is hired. */
  avgDaysToHire: number | null;
}

/** Shape returned by GET /dashboard/recruiter. */
export interface DashboardRecentApplication {
  id: string;
  candidateName: string;
  jobId: string;
  jobTitle: string;
  matchScore: number | null;
  status: ApplicationStatus;
  appliedAt: string;
}

export interface DashboardActiveJob {
  id: string;
  title: string;
  status: BackendJobStatus;
  applications: number;
}

export interface RecruiterDashboardData {
  stats: DashboardStats;
  activeJobPosts: DashboardActiveJob[];
  recentApplications: DashboardRecentApplication[];
}

/**
 * Sample data for demos and local work without a populated backend.
 * Turned on with NEXT_PUBLIC_USE_MOCK_DASHBOARD=true; the dashboard labels it
 * as sample data whenever it is shown.
 */
export function shouldUseMockDashboard(): boolean {
  return (
    process.env.NEXT_PUBLIC_USE_MOCK_DASHBOARD?.trim().toLowerCase() === "true"
  );
}

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function getMockDashboardData(): RecruiterDashboardData {
  return {
    stats: {
      activeJobs: 8,
      totalJobs: 11,
      totalApplicants: 248,
      newApplicantsToday: 34,
      shortlisted: 38,
      interviewing: 12,
      hired: 4,
      avgDaysToHire: 8.4,
    },
    activeJobPosts: [
      { id: "mock-job-1", title: "Senior Frontend Developer", status: "OPEN", applications: 64 },
      { id: "mock-job-2", title: "Data Scientist", status: "OPEN", applications: 41 },
      { id: "mock-job-3", title: "Product Marketing Manager", status: "OPEN", applications: 29 },
      { id: "mock-job-4", title: "UX/UI Designer", status: "OPEN", applications: 22 },
    ],
    recentApplications: [
      {
        id: "mock-1",
        candidateName: "Sarah Johnson",
        jobId: "mock-job-1",
        jobTitle: "Senior Frontend Developer",
        matchScore: 94,
        status: "APPLIED",
        appliedAt: hoursAgo(2),
      },
      {
        id: "mock-2",
        candidateName: "Michael Chen",
        jobId: "mock-job-2",
        jobTitle: "Data Scientist",
        matchScore: 88,
        status: "APPLIED",
        appliedAt: hoursAgo(3),
      },
      {
        id: "mock-3",
        candidateName: "Emily Rodriguez",
        jobId: "mock-job-3",
        jobTitle: "Product Marketing Manager",
        matchScore: 91,
        status: "SCREENING",
        appliedAt: hoursAgo(5),
      },
      {
        id: "mock-4",
        candidateName: "David Kim",
        jobId: "mock-job-4",
        jobTitle: "UX/UI Designer",
        matchScore: 86,
        status: "SHORTLISTED",
        appliedAt: hoursAgo(6),
      },
      {
        id: "mock-5",
        candidateName: "Lisa Anderson",
        jobId: "mock-job-5",
        jobTitle: "Senior Frontend Developer",
        matchScore: 82,
        status: "SCREENING",
        appliedAt: hoursAgo(8),
      },
      {
        id: "mock-6",
        candidateName: "James Wilson",
        jobId: "mock-job-6",
        jobTitle: "Data Scientist",
        matchScore: 79,
        status: "APPLIED",
        appliedAt: hoursAgo(10),
      },
    ],
  };
}

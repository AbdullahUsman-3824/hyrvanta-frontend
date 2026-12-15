"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { formatJobStatus } from "@/repositories/job.repository";
import { useRecruiterDashboard } from "@/components/recruiter/dashboard/RecruiterDashboardData";
import { Skeleton } from "@/components/ui/Skeleton";

export default function ActiveJobsOverview() {
  const router = useRouter();
  // Published jobs come with the dashboard response: no request of its own.
  const { data, isLoading, error: loadError, reload } = useRecruiterDashboard();
  const visibleJobs = data?.activeJobPosts ?? [];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-syne text-xl font-semibold text-midnight">
          Active Job Posts
        </h2>
        <button
          onClick={() => router.push("/recruiter/jobs")}
          className="flex items-center gap-1.5 text-sm font-medium text-primary-dark transition-colors hover:text-blue-600"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-busy="true"
          aria-live="polite"
          className="space-y-4"
        >
          <span className="sr-only">Loading active jobs...</span>
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="rounded-lg border border-gray-200 p-4"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-1/2" />
                  <Skeleton className="h-3 w-1/3" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-9 w-16 rounded-lg" />
                  <Skeleton className="h-9 w-20 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : loadError ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-danger/20 bg-danger/10 p-4 text-sm text-red-700"
        >
          <span>Couldn&apos;t load your jobs.</span>
          <button
            type="button"
            onClick={reload}
            className="rounded-lg border border-danger/30 bg-white px-3 py-1.5 font-medium"
          >
            Try again
          </button>
        </div>
      ) : visibleJobs.length > 0 ? (
        <div className="space-y-4">
          {visibleJobs.map((job) => (
            <div
              key={job.id}
              className="rounded-lg border border-gray-200 p-4 transition hover:border-primary/40"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-syne text-base font-semibold text-midnight">
                      {job.title}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        formatJobStatus(job.status) === "Published"
                          ? "bg-success/10 text-green-800"
                          : formatJobStatus(job.status) === "Closed"
                            ? "bg-danger/10 text-red-700"
                            : "bg-slate/10 text-slate"
                      }`}
                    >
                      {formatJobStatus(job.status)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => router.push(`/recruiter/jobs/${job.id}`)}
                    className="rounded-lg bg-surface px-4 py-2 text-sm font-medium text-midnight transition-colors hover:bg-gray-200"
                  >
                    View
                  </button>
                  <button
                    onClick={() => router.push(`/recruiter/jobs/${job.id}`)}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-midnight transition-colors hover:bg-blue-600"
                  >
                    Manage
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate">
          No published jobs yet.{" "}
          <button
            type="button"
            onClick={() => router.push("/recruiter/jobs/post")}
            className="font-medium text-primary-dark hover:text-blue-600"
          >
            Post a job
          </button>
        </p>
      )}
    </div>
  );
}

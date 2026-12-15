"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileText, User } from "lucide-react";
import { useRecruiterDashboard } from "@/components/recruiter/dashboard/RecruiterDashboardData";
import { Skeleton } from "@/components/ui/Skeleton";
import type { ApplicationStatus } from "@/types/job.types";

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  APPLIED: "New",
  SCREENING: "Under Review",
  SHORTLISTED: "Shortlisted",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
  WITHDRAWN: "Withdrawn",
};

function getStatusColor(status: ApplicationStatus) {
  switch (status) {
    case "APPLIED":
      return "bg-primary/10 text-primary-dark";
    case "SCREENING":
    case "INTERVIEW":
    case "OFFER":
      return "bg-warning/10 text-amber-800";
    case "SHORTLISTED":
    case "HIRED":
      return "bg-success/10 text-green-800";
    case "REJECTED":
      return "bg-danger/10 text-red-700";
    default:
      return "bg-slate/10 text-slate";
  }
}

function getMatchScoreColor(score: number) {
  if (score >= 90) return "bg-success/10 text-green-800 border-success/20";
  if (score >= 80) return "bg-cyan/10 text-cyan-800 border-cyan/20";
  if (score >= 70) return "bg-warning/10 text-amber-800 border-warning/20";
  return "bg-slate/10 text-slate border-slate/20";
}

function formatAppliedTime(isoDate: string): string {
  const minutes = Math.round((Date.now() - new Date(isoDate).getTime()) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function RecentApplications() {
  const { data, isLoading, error, isMock, reload } = useRecruiterDashboard();
  const applications = data?.recentApplications ?? [];

  return (
    <div className="min-w-0 bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-syne text-xl font-semibold text-midnight">
          Recent Applications
        </h2>
        <Link
          href="/recruiter/applicants"
          className="flex items-center gap-1.5 text-primary-dark hover:text-blue-600 text-sm font-medium transition-colors"
        >
          View All
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-busy="true"
          aria-live="polite"
          className="space-y-3"
        >
          <span className="sr-only">Loading recent applications...</span>
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="flex items-center gap-4 rounded-lg border border-gray-200 p-3"
            >
              <Skeleton className="h-11 w-11 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-2/5" />
                <Skeleton className="h-3 w-3/5" />
              </div>
              <Skeleton className="h-9 w-20 shrink-0 rounded-lg" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-danger/20 bg-danger/10 p-4 text-sm text-red-700"
        >
          <span>Couldn&apos;t load recent applications.</span>
          <button
            type="button"
            onClick={reload}
            className="rounded-lg border border-danger/30 bg-white px-3 py-1.5 font-medium"
          >
            Try again
          </button>
        </div>
      ) : applications.length === 0 ? (
        <p className="text-sm text-slate">
          No applications yet. They&apos;ll appear here as candidates apply.
        </p>
      ) : (
        <div className="space-y-3">
          {applications.map((application, index) => (
            <motion.div
              key={application.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:border-primary/30 hover:bg-surface/50 sm:flex-row sm:items-center sm:gap-4"
            >
              {/* Row 1: avatar + info + score */}
              <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                <div className="shrink-0 w-11 h-11 bg-navy rounded-full flex items-center justify-center text-white">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-midnight text-sm truncate">
                    {application.candidateName}
                  </h3>
                  <p className="text-slate text-xs truncate">
                    {application.jobTitle}
                  </p>
                </div>

                {application.matchScore !== null && (
                  <div
                    className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold border ${getMatchScoreColor(
                      application.matchScore,
                    )}`}
                  >
                    {Math.round(application.matchScore)}%
                  </div>
                )}
              </div>

              {/* Row 2 (mobile) / same line (desktop): status + time + button */}
              <div className="flex items-center justify-between gap-3 sm:justify-end sm:gap-4">
                <span
                  className={`shrink-0 px-2.5 py-1 text-xs font-medium rounded-full ${getStatusColor(
                    application.status,
                  )}`}
                >
                  {STATUS_LABELS[application.status] ?? application.status}
                </span>

                <span className="hidden sm:block shrink-0 text-slate text-xs">
                  {formatAppliedTime(application.appliedAt)}
                </span>

                {isMock ? (
                  <span
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-slate/10 text-slate text-xs font-medium rounded-lg"
                    title="Sample data has no application to open"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    Sample
                  </span>
                ) : (
                  <Link
                    href={`/recruiter/applicants/${application.id}`}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-primary hover:bg-blue-600 text-midnight text-xs font-medium rounded-lg transition-colors"
                    aria-label={`Review ${application.candidateName}'s application`}
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    Review
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

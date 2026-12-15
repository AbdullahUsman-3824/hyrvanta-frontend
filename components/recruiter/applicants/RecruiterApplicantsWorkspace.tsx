"use client";

import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { TableSkeleton } from "@/components/ui/TableSkeleton";
import { RefreshCw, Search } from "lucide-react";
import ApplicantTable from "@/components/recruiter/applicants/ApplicantTable";
import type {
  Application,
  ApplicationListResponse,
  ApplicationListSortBy,
  ApplicationListSortOrder,
  ApplicationStatus,
  JobProcessingStatusResponse,
} from "@/types/job.types";

export type StatusFilter = "All" | ApplicationStatus;
export type TableSortKey = ApplicationListSortBy;

interface RecruiterApplicantsWorkspaceProps {
  selectedJobId: string;
  loadingApplications: boolean;
  applicationsError: string | null;
  onReload: () => void;
  retryingFailed: boolean;
  retryError: string | null;
  processingStatus: JobProcessingStatusResponse | null;
  onRetryFailed: () => void;
  applications: Application[];
  applicationsMeta: ApplicationListResponse["meta"];
  search: string;
  onSearchChange: (value: string) => void;
  activeStatus: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  sortBy: TableSortKey;
  onSortByChange: (value: TableSortKey) => void;
  sortOrder: ApplicationListSortOrder;
  onSortOrderChange: (value: ApplicationListSortOrder) => void;
  page: number;
  onPageChange: (page: number) => void;
}

function formatProcessingStatus(status: JobProcessingStatusResponse["status"]) {
  switch (status) {
    case "PENDING":
      return "Pending";
    case "RUNNING":
      return "Running";
    case "COMPLETED":
      return "Completed";
    case "FAILED":
      return "Failed";
    case "CANCELLED":
      return "Cancelled";
    case "SKIPPED":
      return "Skipped";
    default:
      return "Idle";
  }
}

function formatProcessingTask(
  task: JobProcessingStatusResponse["currentTask"],
) {
  switch (task) {
    case "RESUME_PARSE":
      return "Resume Parse";
    case "RESUME_ANALYSIS":
      return "Resume Analysis";
    case "RANKING":
      return "Ranking";
    case "SHORTLISTING":
      return "Shortlisting";
    case "AI_INTERVIEW":
      return "AI Interview";
    case "EMAIL_NOTIFICATION":
      return "Email Notification";
    default:
      return "No active task";
  }
}

export default function RecruiterApplicantsWorkspace({
  selectedJobId,
  loadingApplications,
  applicationsError,
  onReload,
  retryingFailed,
  retryError,
  processingStatus,
  onRetryFailed,
  applications,
  applicationsMeta,
  search,
  onSearchChange,
  activeStatus,
  onStatusChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  page,
  onPageChange,
}: RecruiterApplicantsWorkspaceProps) {
  const failedCount = processingStatus?.progress.failed ?? 0;
  const processingCount = processingStatus?.progress.processing ?? 0;
  const completedCount = processingStatus?.progress.completed ?? 0;
  const retryCount = processingStatus?.retryCount ?? 0;
  const statusLabel = processingStatus
    ? formatProcessingStatus(processingStatus.status)
    : "Idle";
  const currentTaskLabel = processingStatus
    ? formatProcessingTask(processingStatus.currentTask)
    : "No active task";

  if (!selectedJobId) {
    return (
      <section className="rounded-xl border border-dashed border-slate/20 bg-white/60 p-8 text-center">
        <h2 className="font-syne text-xl font-semibold text-midnight">
          Choose a job to view applications
        </h2>
        <p className="mt-2 text-sm text-slate">
          Pick a job above to see its applicants.
        </p>
      </section>
    );
  }

  if (loadingApplications && applications.length === 0 && !applicationsError) {
    return <TableSkeleton rows={8} columns={6} label="Loading applications..." />;
  }

  return (
    <div className="space-y-6">
      <section className="space-y-4 border-b border-secondary/20 pb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-syne text-xl font-semibold text-midnight">
              AI Processing
            </h2>
            <p className="mt-1 text-sm text-slate">Status: {statusLabel}</p>
          </div>

          <div className="flex flex-col items-end gap-1">
            <button
              type="button"
              onClick={onRetryFailed}
              className="inline-flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-sm font-medium text-amber-800 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={failedCount === 0 || retryingFailed}
            >
              {retryingFailed ? (
                <ButtonLoader label="Retrying..." />
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  {failedCount > 0
                    ? `Retry ${failedCount} failed`
                    : "Retry failed"}
                </>
              )}
            </button>
            {retryCount > 0 && (
              <span className="text-xs text-slate">
                Retried {retryCount} {retryCount === 1 ? "time" : "times"}
              </span>
            )}
            {retryError && (
              <span role="alert" className="text-xs text-red-700">
                {retryError}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-slate">Completed</span>
            <span className="text-xl font-bold text-green-800 tabular-nums">
              {completedCount}
            </span>
          </div>
          <span className="hidden h-8 w-px bg-secondary/20 sm:block" />
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-slate">Processing</span>
            <span className="text-xl font-bold text-amber-800 tabular-nums">
              {processingCount}
            </span>
          </div>
          <span className="hidden h-8 w-px bg-secondary/20 sm:block" />
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-slate">Failed</span>
            <span className="text-xl font-bold text-red-700 tabular-nums">
              {failedCount}
            </span>
          </div>
        </div>

        <div className="text-sm text-slate">
          <span className="font-medium text-midnight">Current task:</span>{" "}
          {currentTaskLabel}
        </div>
      </section>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
          <input
            type="search"
            aria-label="Search applicants by name or email"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search candidate name or email..."
            className="h-10 w-full rounded-lg border border-secondary/30 bg-white pl-10 pr-3 text-sm text-midnight outline-none transition hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by status"
            value={activeStatus}
            onChange={(event) =>
              onStatusChange(event.target.value as StatusFilter)
            }
            className="h-10 rounded-lg border border-secondary/30 bg-white px-3 text-sm text-midnight outline-none transition hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="All">Status: All</option>
            <option value="APPLIED">Applied</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="INTERVIEW">Interview</option>
            <option value="OFFER">Offer</option>
            <option value="HIRED">Hired</option>
            <option value="REJECTED">Rejected</option>
            <option value="WITHDRAWN">Withdrawn</option>
          </select>

          <select
            aria-label="Sort by"
            value={sortBy}
            onChange={(event) =>
              onSortByChange(event.target.value as TableSortKey)
            }
            className="h-10 rounded-lg border border-secondary/30 bg-white px-3 text-sm text-midnight outline-none transition hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="rankPosition">Sort: Rank</option>
            <option value="matchScore">Sort: Match Score</option>
            <option value="appliedAt">Sort: Applied</option>
          </select>

          <button
            type="button"
            onClick={() =>
              onSortOrderChange(sortOrder === "asc" ? "desc" : "asc")
            }
            className="inline-flex h-10 items-center justify-center rounded-lg border border-secondary/30 bg-white px-3 text-sm font-medium text-midnight transition hover:border-primary/40 hover:bg-surface"
            aria-label={`Sort order: ${sortOrder === "asc" ? "ascending" : "descending"}. Switch order`}
          >
            {sortOrder === "asc" ? "Asc" : "Desc"}
          </button>
        </div>
      </div>

      <div>
        <div className="pb-3">
          <h2 className="font-syne text-xl font-semibold text-midnight">
            Applications
          </h2>
          {!applicationsError && (
            <p className="mt-1 text-sm text-slate">
              {applicationsMeta.total}{" "}
              {applicationsMeta.total === 1 ? "applicant" : "applicants"}
            </p>
          )}
        </div>

        {applicationsError ? (
          <section
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/20 bg-danger/10 p-5 text-red-700"
          >
            <div>
              <h3 className="font-semibold">Couldn&apos;t load applicants</h3>
              <p className="mt-1 text-sm text-danger/80">{applicationsError}</p>
            </div>
            <button
              type="button"
              onClick={onReload}
              disabled={loadingApplications}
              className="inline-flex items-center gap-2 rounded-lg border border-danger/30 bg-white px-3 py-2 text-sm font-medium text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loadingApplications ? (
                <ButtonLoader label="Retrying..." />
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  Try again
                </>
              )}
            </button>
          </section>
        ) : (
          <LoadingOverlay loading={loadingApplications} label="Updating applicants...">
            <ApplicantTable
              applications={applications}
              total={applicationsMeta.total}
              totalPages={applicationsMeta.totalPages}
              pageSize={applicationsMeta.limit}
              page={page}
              onPageChange={onPageChange}
              sortKey={sortBy}
              sortDirection={sortOrder}
              onSortChange={onSortByChange}
              loading={loadingApplications}
            />
          </LoadingOverlay>
        )}
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import RecruiterApplicantsHeader from "@/components/recruiter/applicants/RecruiterApplicantsHeader";
import RecruiterApplicantsWorkspace, {
  type StatusFilter,
  type TableSortKey,
} from "@/components/recruiter/applicants/RecruiterApplicantsWorkspace";
import { TableSkeleton } from "@/components/ui/TableSkeleton";
import { RefreshCw } from "lucide-react";
import {
  getApplicationsForJob,
  getJobSummary,
  getJobProcessingStatus,
  getJobTitles,
  retryFailedApplicationsForJob,
} from "@/repositories/job.repository";
import {
  Application,
  ApplicationListResponse,
  JobProcessingStatusResponse,
  JobTitleRecord,
  JobSummaryRecord,
} from "@/types/job.types";

const PAGE_SIZE = 20;

const STATUS_FILTERS: StatusFilter[] = [
  "All",
  "APPLIED",
  "SHORTLISTED",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
  "WITHDRAWN",
];

function readStatus(value: string | null): StatusFilter {
  return STATUS_FILTERS.find((status) => status === value) ?? "All";
}

export default function RecruiterApplicantsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [jobTitles, setJobTitles] = useState<JobTitleRecord[]>([]);
  // The job and status filter live in the URL, so Back and shared links keep them.
  const [selectedJobId, setSelectedJobId] = useState(
    () => searchParams.get("jobId") ?? "",
  );
  const [selectedJobSummary, setSelectedJobSummary] =
    useState<JobSummaryRecord | null>(null);
  const [processingStatus, setProcessingStatus] =
    useState<JobProcessingStatusResponse | null>(null);
  const [loadingTitles, setLoadingTitles] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [retryingFailed, setRetryingFailed] = useState(false);
  const [titlesError, setTitlesError] = useState<string | null>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [applicationsError, setApplicationsError] = useState<string | null>(
    null,
  );
  const [search, setSearch] = useState("");
  const [activeStatus, setActiveStatus] = useState<StatusFilter>(() =>
    readStatus(searchParams.get("status")),
  );
  const [sortBy, setSortBy] = useState<TableSortKey>("rankPosition");
  // Rank 1 is the best match, so rank sorts ascending by default.
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [retryError, setRetryError] = useState<string | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [applicationsMeta, setApplicationsMeta] = useState<
    ApplicationListResponse["meta"]
  >({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 1,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadJobTitles() {
      try {
        setLoadingTitles(true);
        setTitlesError(null);
        const titles = await getJobTitles();
        if (!isMounted) return;
        setJobTitles(titles);
        setSelectedJobId((current) => {
          if (current && titles.some((title) => title.id === current)) {
            return current;
          }
          return titles[0]?.id ?? "";
        });
      } catch (requestError) {
        if (!isMounted) return;
        setTitlesError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load job titles.",
        );
      } finally {
        if (isMounted) setLoadingTitles(false);
      }
    }

    void loadJobTitles();

    return () => {
      isMounted = false;
    };
  }, [reloadKey]);

  // Clear the previous job's data as soon as no job is selected.
  const [shownJobId, setShownJobId] = useState(selectedJobId);
  if (shownJobId !== selectedJobId) {
    setShownJobId(selectedJobId);
    if (!selectedJobId) {
      setSelectedJobSummary(null);
      setProcessingStatus(null);
      setApplications([]);
      setApplicationsMeta({
        page: 1,
        limit: PAGE_SIZE,
        total: 0,
        totalPages: 1,
      });
      setApplicationsError(null);
      setSummaryError(null);
      setLoadingApplications(false);
    }
  }

  useEffect(() => {
    if (!selectedJobId) {
      return;
    }

    let isMounted = true;

    async function loadJobOverview() {
      try {
        setSummaryError(null);

        const [summaryResult, processingResult] = await Promise.allSettled([
          getJobSummary(selectedJobId),
          getJobProcessingStatus(selectedJobId),
        ]);

        if (!isMounted) return;

        if (summaryResult.status === "fulfilled") {
          setSelectedJobSummary(summaryResult.value);
        } else {
          setSelectedJobSummary(null);
          setSummaryError(
            summaryResult.reason instanceof Error
              ? summaryResult.reason.message
              : "Failed to load job summary.",
          );
        }

        if (processingResult.status === "fulfilled") {
          setProcessingStatus(processingResult.value);
        } else {
          setProcessingStatus(null);
        }
      } catch (requestError) {
        if (!isMounted) return;
        setSelectedJobSummary(null);
        setProcessingStatus(null);
        setSummaryError(
          requestError instanceof Error
            ? requestError.message
            : "Failed to load job summary.",
        );
      } finally {
        // no-op; the main applications loader owns the visible loading state
      }
    }

    void loadJobOverview();

    return () => {
      isMounted = false;
    };
  }, [selectedJobId, reloadKey]);

  useEffect(() => {
    if (!selectedJobId) return;

    let isMounted = true;

    async function loadApplications() {
      try {
        setLoadingApplications(true);
        setApplicationsError(null);

        const response = await getApplicationsForJob(selectedJobId, {
          page,
          limit: PAGE_SIZE,
          search: search.trim() || undefined,
          status: activeStatus === "All" ? undefined : activeStatus,
          sortBy,
          sortOrder,
        });

        if (!isMounted) return;

        setApplications(response.data);
        setApplicationsMeta(response.meta);
      } catch (requestError) {
        if (!isMounted) return;
        setApplications([]);
        setApplicationsMeta({
          page,
          limit: PAGE_SIZE,
          total: 0,
          totalPages: 1,
        });
        setApplicationsError(
          requestError instanceof Error
            ? requestError.message
            : "Failed to load applications.",
        );
      } finally {
        if (isMounted) setLoadingApplications(false);
      }
    }

    void loadApplications();

    return () => {
      isMounted = false;
    };
  }, [activeStatus, page, search, selectedJobId, sortBy, sortOrder, reloadKey]);

  const syncUrl = useCallback(
    (jobId: string, status: StatusFilter) => {
      const params = new URLSearchParams();
      if (jobId) params.set("jobId", jobId);
      if (status !== "All") params.set("status", status);
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router],
  );

  useEffect(() => {
    if (selectedJobId) syncUrl(selectedJobId, activeStatus);
  }, [activeStatus, selectedJobId, syncUrl]);

  const selectedJob = useMemo(
    () =>
      selectedJobSummary ??
      jobTitles.find((jobTitle) => jobTitle.id === selectedJobId) ??
      null,
    [jobTitles, selectedJobId, selectedJobSummary],
  );

  const failedApplicationsCount = processingStatus?.progress.failed ?? 0;

  const handleJobChange = (jobId: string) => {
    setSelectedJobId(jobId);
    setPage(1);
    setSearch("");
    setActiveStatus("All");
    setSortBy("rankPosition");
    setSortOrder("asc");
    setRetryError(null);
    setSelectedJobSummary(null);
    setProcessingStatus(null);
    setApplications([]);
    setApplicationsMeta({
      page: 1,
      limit: PAGE_SIZE,
      total: 0,
      totalPages: 1,
    });
  };

  const handleRetryFailed = async () => {
    if (!selectedJobId || failedApplicationsCount === 0) return;

    try {
      setRetryingFailed(true);
      setRetryError(null);
      await retryFailedApplicationsForJob(selectedJobId);
      const [summaryResult, processingResult, applicationsResult] =
        await Promise.allSettled([
          getJobSummary(selectedJobId),
          getJobProcessingStatus(selectedJobId),
          getApplicationsForJob(selectedJobId, {
            page,
            limit: PAGE_SIZE,
            search: search.trim() || undefined,
            status: activeStatus === "All" ? undefined : activeStatus,
            sortBy,
            sortOrder,
          }),
        ]);

      if (summaryResult.status === "fulfilled") {
        setSelectedJobSummary(summaryResult.value);
      }
      if (processingResult.status === "fulfilled") {
        setProcessingStatus(processingResult.value);
      }
      if (applicationsResult.status === "fulfilled") {
        setApplications(applicationsResult.value.data);
        setApplicationsMeta(applicationsResult.value.meta);
      }
    } catch (requestError) {
      setRetryError(
        requestError instanceof Error
          ? requestError.message
          : "Could not retry the failed applications.",
      );
    } finally {
      setRetryingFailed(false);
    }
  };

  if (loadingTitles && jobTitles.length === 0) {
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

  if (titlesError) {
    return (
      <div className="min-h-screen bg-surface p-6">
        <div className="mx-auto max-w-7xl">
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/20 bg-danger/10 p-6"
          >
            <div>
              <h2 className="font-semibold text-red-700">
                Error loading job titles
              </h2>
              <p className="mt-1 text-sm text-danger/80">{titlesError}</p>
            </div>
            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="inline-flex items-center gap-2 rounded-lg border border-danger/30 bg-white px-3 py-2 text-sm font-medium text-red-700"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface p-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <RecruiterApplicantsHeader
          jobTitles={jobTitles}
          selectedJobId={selectedJobId}
          selectedJobTitle={selectedJob?.title ?? null}
          applicationCount={
            selectedJobSummary?.applications ?? applicationsMeta.total
          }
          jobOpenings={selectedJobSummary?.openings ?? null}
          onJobChange={handleJobChange}
        />

        <RecruiterApplicantsWorkspace
          selectedJobId={selectedJobId}
          loadingApplications={loadingApplications}
          applicationsError={summaryError ?? applicationsError}
          onReload={() => setReloadKey((key) => key + 1)}
          retryingFailed={retryingFailed}
          retryError={retryError}
          processingStatus={processingStatus}
          onRetryFailed={handleRetryFailed}
          applications={applications}
          applicationsMeta={applicationsMeta}
          search={search}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          activeStatus={activeStatus}
          onStatusChange={(value) => {
            setActiveStatus(value);
            setPage(1);
          }}
          sortBy={sortBy}
          onSortByChange={(value) => {
            setSortBy(value);
            // Best first: rank 1 on top, highest score and newest first.
            setSortOrder(value === "rankPosition" ? "asc" : "desc");
            setPage(1);
          }}
          sortOrder={sortOrder}
          onSortOrderChange={(value) => {
            setSortOrder(value);
            setPage(1);
          }}
          page={page}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}

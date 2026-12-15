"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { PageLoader } from "@/components/ui/PageLoader";
import JobForm from "@/components/recruiter/jobs/management/JobForm";
import { getJob } from "@/repositories/job.repository";
import { JobRecord } from "@/types/job.types";

export default function EditJobPage() {
  const params = useParams<{ id: string }>();
  const jobId = params?.id;

  const [isLoading, setIsLoading] = useState(true);
  const [job, setJob] = useState<JobRecord | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    const loadJob = async () => {
      if (!jobId) {
        if (isActive) {
          setLoadError("Invalid job ID");
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setLoadError(null);

      try {
        const jobRecord = await getJob(jobId);
        if (isActive) {
          setJob(jobRecord);
        }
      } catch (error) {
        if (isActive) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Unable to load job details",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadJob();

    return () => {
      isActive = false;
    };
  }, [jobId, reloadKey]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface p-6">
        <PageLoader label="Loading job details..." />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface p-6 text-midnight">
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/20 bg-danger/5 p-4 text-sm text-red-700"
        >
          <div className="flex items-center gap-2">
            <TriangleAlert className="h-4 w-4" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="inline-flex items-center gap-2 rounded-lg border border-danger/30 bg-white px-3 py-1.5 text-xs font-medium text-red-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return <JobForm mode="edit" data={job} />;
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Toast from "@/components/ui/Toast";
import { PageLoader } from "@/components/ui/PageLoader";
import HireConfirmModal from "@/components/recruiter/interviews/HireConfirmModal";
import InterviewReportView from "@/components/recruiter/interviews/report/InterviewReportView";
import { InterviewApiError } from "@/lib/interview-client";
import { getInterviewReport } from "@/services/interview.service";
import {
  getAllHiredApplicationIds,
  hireCandidate,
} from "@/services/application.service";
import type { InterviewReport } from "@/types/interview.types";

type ToastType = "success" | "error" | "info";

export default function InterviewReportPage() {
  // The folder is named [applicationId]; falling back to the first param keeps
  // the page working if the folder is ever renamed.
  const params = useParams<Record<string, string | string[]>>();
  const rawId = params
    ? (params.applicationId ?? Object.values(params)[0])
    : undefined;
  const applicationId = Array.isArray(rawId) ? rawId[0] : rawId;

  // The result is stored with the id it belongs to, so a new id shows the
  // loading state straight away without resetting state inside the effect.
  const [result, setResult] = useState<{
    id: string;
    report: InterviewReport | null;
    error: string | null;
  } | null>(null);
  const current = result && result.id === applicationId ? result : null;
  const report = current?.report ?? null;
  const error = !applicationId
    ? "Missing application id in the URL."
    : (current?.error ?? null);
  const isLoading = Boolean(applicationId) && !current;
  const [reloadKey, setReloadKey] = useState(0);
  const [isHired, setIsHired] = useState(false);
  const [showHireModal, setShowHireModal] = useState(false);
  const [isHiring, setIsHiring] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
    visible: boolean;
  }>({ message: "", type: "success", visible: false });

  const showToast = useCallback((message: string, type: ToastType) => {
    setToast({ message, type, visible: true });
  }, []);

  const closeToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  useEffect(() => {
    if (!applicationId) return;

    let cancelled = false;
    const finish = (next: {
      report: InterviewReport | null;
      error: string | null;
    }) => {
      if (!cancelled) setResult({ id: applicationId, ...next });
    };

    // Safety net: never spin forever, even if a request hangs.
    const timer = window.setTimeout(() => {
      finish({
        report: null,
        error: "Loading the report timed out. Please try again.",
      });
    }, 20_000);

    getInterviewReport(applicationId)
      .then((data) => {
        finish({ report: data, error: null });

        // Background check: must never block or break the report.
        getAllHiredApplicationIds()
          .then((hired) => {
            if (!cancelled && hired.has(data.applicationId)) setIsHired(true);
          })
          .catch(() => undefined);
      })
      .catch((err) => {
        console.error("Failed to load interview report", err);
        finish({
          report: null,
          error:
            err instanceof InterviewApiError && err.status === 404
              ? "No completed interview was found for this application yet."
              : err instanceof Error
                ? err.message
                : "Unable to load the report.",
        });
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [applicationId, reloadKey]);

  const retryLoad = useCallback(() => {
    setResult(null);
    setReloadKey((prev) => prev + 1);
  }, []);

  const handleConfirmHire = useCallback(
    async (sendEmail: boolean) => {
      if (!report || isHiring) return;

      setIsHiring(true);
      try {
        await hireCandidate(report.applicationId, sendEmail);
        setIsHired(true);
        setShowHireModal(false);
        showToast(
          `${report.candidate.fullName} has been marked as hired.`,
          "success",
        );
      } catch (err) {
        showToast(
          err instanceof Error ? err.message : "Unable to hire this candidate.",
          "error",
        );
      } finally {
        setIsHiring(false);
      }
    },
    [report, isHiring, showToast],
  );

  return (
    <div className="min-h-screen bg-[#F4F7FF] p-6">
      <div className="mx-auto max-w-4xl">
        {isLoading ? (
          <PageLoader
            fullScreen={false}
            label="Preparing interview report…"
            description="Report generation can take a moment while answers and evaluation scores are gathered."
            className="py-24"
          />
        ) : error || !report ? (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-[#E63946]/30 bg-[#FDECEE] p-6 text-center text-sm font-medium text-[#B42332]">
            <p>{error ?? "Report not found."}</p>
            {applicationId && (
              <button
                type="button"
                onClick={retryLoad}
                className="rounded-lg border border-[#E63946]/30 bg-white px-4 py-2 text-sm font-semibold text-[#B42332] hover:bg-[#FDECEE]"
              >
                Retry
              </button>
            )}
          </div>
        ) : (
          <InterviewReportView
            report={report}
            isHired={isHired}
            onHire={() => setShowHireModal(true)}
          />
        )}
      </div>

      {showHireModal && report && (
        <HireConfirmModal
          key={report.applicationId}
          candidateName={report.candidate.fullName}
          jobTitle={report.job.title}
          isSubmitting={isHiring}
          onCancel={() => setShowHireModal(false)}
          onConfirm={(sendEmail) => void handleConfirmHire(sendEmail)}
        />
      )}

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={closeToast}
      />
    </div>
  );
}
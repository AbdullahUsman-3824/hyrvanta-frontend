"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  Star,
  CheckCircle,
  ChevronDown,
  ScanSearch,
  Users,
  XCircle,
} from "lucide-react";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { Skeleton } from "@/components/ui/Skeleton";
import { Spinner } from "@/components/ui/Spinner";
import { useRouter } from "next/navigation";
import { useShortlist } from "@/hooks/useShortlist";
import { SORT_OPTIONS } from "@/lib/constants/shortlist.constants";
import ShortlistedCard from "@/components/recruiter/shortlisted/ShortlistedCard";
import RejectedPanel from "@/components/recruiter/shortlisted/RejectedPanel";
import FinalizeBar from "@/components/recruiter/shortlisted/FinalizeBar";
import FinalizeModal from "@/components/recruiter/shortlisted/FinalizeModal";
import RemoveConfirmModal from "@/components/recruiter/shortlisted/RemoveConfirmModal";

export default function ShortlistedPage() {
  const router = useRouter();
  const {
    job,
    jobs,
    selectedJobId,
    setSelectedJobId,
    isJobsLoading,
    jobsError,
    shortlisted,
    rejected,
    stats,
    showRejectedPanel,
    setShowRejectedPanel,
    selectedRejected,
    toggleSelectRejected,
    clearSelectedRejected,
    topNValue,
    setTopNValue,
    showFinalizeModal,
    setShowFinalizeModal,
    removeConfirmId,
    setRemoveConfirmId,
    removeConfirmName,
    sortBy,
    setSortBy,
    isFinalized,
    isFinalizing,
    toast,
    isLoadingShortlisted,
    isLoadingRejected,
    rejectedSearch,
    setRejectedSearch,
    shortlistedError,
    actionState,
    refresh,
    handleRemoveFromShortlist,
    handleManualShortlist,
    handleTopNShortlist,
    handleBulkShortlist,
    handleFinalize,
    handleSaveDraft,
  } = useShortlist();

  const activeJobLabel =
    jobs.find((candidateJob) => candidateJob.id === selectedJobId)?.title ??
    job.title;

  const handleBack = () => {
    if (selectedJobId) {
      router.push(`/recruiter/jobs/${selectedJobId}`);
    } else {
      router.back();
    }
  };

  return (
    // The recruiter layout already renders a 4rem top bar, so this fills the
    // remaining viewport height exactly (no extra scrolling / dead space).
    <div className="flex min-h-[calc(100vh-4rem)] min-w-0 flex-col overflow-x-clip bg-[#F4F7FF]">
      {/* ── Toast ──────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`fixed top-20 right-4 left-4 sm:left-auto sm:right-5 z-60 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-white text-[13px] font-medium sm:max-w-xs ${
              toast.type === "error"
                ? "bg-[#E63946]"
                : toast.type === "info"
                  ? "bg-[#1557D8]"
                  : "bg-[#00B37E]"
            }`}
          >
            <CheckCircle size={15} className="shrink-0" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Page header ────────────────────────────────────────────────────── */}
      <header className="border-b border-[#E2E8F0] bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <button
              type="button"
              onClick={handleBack}
              className="mb-1.5 inline-flex items-center gap-1 text-[12px] text-[#4A5568] transition-colors hover:text-[#0D1B2A]"
            >
              <ChevronLeft size={14} aria-hidden="true" />
              {selectedJobId ? `Open ${activeJobLabel}` : "Back"}
            </button>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-syne text-[20px] font-bold leading-tight text-[#0D1B2A]">
                Shortlisted Candidates
              </h1>
              {jobsError && (
                <span className="rounded-full bg-[#FFF3E0] px-3 py-1 text-[11px] font-medium text-[#854F0B]">
                  {jobsError}
                </span>
              )}
            </div>
            {job.company ? (
              <p className="mt-0.5 text-[13px] text-[#4A5568]">
                {[job.company, job.department].filter(Boolean).join(" · ")}
                {" · "}
                {job.applicantsCount}{" "}
                {job.applicantsCount === 1 ? "applicant" : "applicants"}
              </p>
            ) : (
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] text-[#4A5568]">
                <Spinner size="sm" decorative className="h-3.5 w-3.5" />
                Loading job…
              </p>
            )}
          </div>

          <label className="flex w-full flex-col gap-1 sm:w-72">
            <span className="text-xs font-semibold text-[#4A5568]">
              Select job
            </span>
            <div className="relative">
              <select
                value={
                  jobs.some((candidateJob) => candidateJob.id === selectedJobId)
                    ? selectedJobId
                    : ""
                }
                onChange={(event) => setSelectedJobId(event.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-[#E2E8F0] bg-white px-4 pr-10 text-sm font-medium text-[#0D1B2A] outline-none transition-colors hover:border-[#1E6FFF] focus:border-[#1E6FFF]"
                disabled={isJobsLoading && jobs.length === 0}
              >
                {jobs.length === 0 && (
                  <option value="" disabled>
                    Loading jobs...
                  </option>
                )}
                {jobs.map((candidateJob) => (
                  <option key={candidateJob.id} value={candidateJob.id}>
                    {candidateJob.title} · {candidateJob.applications}{" "}
                    applicants
                  </option>
                ))}
              </select>
              {isJobsLoading && jobs.length === 0 ? (
                <Spinner
                  size="sm"
                  decorative
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#4A5568]"
                />
              ) : (
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#4A5568]"
                />
              )}
            </div>
          </label>
        </div>
      </header>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <main className="flex min-w-0 flex-1 flex-col px-4 py-5 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4">
          {/* Toolbar: stats · sort · candidate pool toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#E1F5EE] px-3 py-1 text-[12px] font-medium text-[#0F6E56]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00B37E]" />
                {stats.totalShortlisted} shortlisted
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-[12px] font-medium text-[#4A5568]">
                <ScanSearch size={11} className="text-[#00C2D1]" />
                {stats.aiSelected} by AI · {stats.manuallyAdded} manual
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {shortlisted.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] text-[#4A5568]">Sort:</span>
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSortBy(opt.value)}
                      className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition duration-150 ${
                        sortBy === opt.value
                          ? "bg-[#1557D8] text-white"
                          : "border border-[#E2E8F0] bg-white text-[#4A5568] hover:border-[#1E6FFF] hover:text-[#1E6FFF]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowRejectedPanel(!showRejectedPanel)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-1.5 text-[13px] font-medium transition duration-200 ${
                  showRejectedPanel
                    ? "border-[#1E6FFF] bg-[#EEF4FF] text-[#1557D8]"
                    : "border-[#E2E8F0] bg-white text-[#4A5568] hover:border-[#1E6FFF] hover:text-[#1E6FFF]"
                }`}
              >
                {showRejectedPanel ? (
                  <XCircle size={14} />
                ) : (
                  <Users size={14} />
                )}
                {showRejectedPanel
                  ? "Close Panel"
                  : `Rejected (${stats.totalRejected})`}
              </button>
            </div>
          </div>

          {/* Main columns */}
          <div className="flex flex-1 flex-col gap-4 lg:flex-row lg:items-start">
            {/* ── Candidate list ──────────────────────────────────────────── */}
            <section className="flex min-w-0 flex-1 flex-col self-stretch">
              {isLoadingShortlisted && shortlisted.length === 0 ? (
                <div
                  role="status"
                  aria-busy="true"
                  aria-live="polite"
                  className="space-y-2.5"
                >
                  <span className="sr-only">
                    Loading shortlisted candidates…
                  </span>
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      aria-hidden="true"
                      className="flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5"
                    >
                      <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
                      <div className="min-w-0 flex-1 space-y-2">
                        <Skeleton className="h-3.5 w-1/3" />
                        <Skeleton className="h-3 w-1/2" />
                        <div className="flex gap-1.5">
                          <Skeleton className="h-4 w-12 rounded-md" />
                          <Skeleton className="h-4 w-14 rounded-md" />
                          <Skeleton className="h-4 w-10 rounded-md" />
                        </div>
                      </div>
                      <Skeleton className="h-7 w-14 shrink-0 rounded-lg" />
                    </div>
                  ))}
                </div>
              ) : shortlistedError ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-[#E63946]/30 bg-white p-8 text-center">
                  <p className="font-syne text-[15px] font-semibold text-[#E63946]">
                    Failed to load shortlisted candidates
                  </p>
                  <p className="text-[13px] text-[#4A5568]">
                    {shortlistedError}
                  </p>
                  <button
                    type="button"
                    onClick={refresh}
                    className="mt-1 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A5568] transition-colors hover:border-[#1E6FFF] hover:text-[#1E6FFF]"
                  >
                    Retry
                  </button>
                </div>
              ) : shortlisted.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-8 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F7FF]">
                    <Star size={22} className="text-[#CBD5E1]" />
                  </div>
                  <p className="font-syne text-[15px] font-semibold text-[#0D1B2A]">
                    No candidates shortlisted yet
                  </p>
                  <p className="mx-auto mt-1.5 max-w-xs text-[13px] text-[#4A5568]">
                    Open the candidate pool to manually add candidates the AI
                    missed
                  </p>
                  <button
                    onClick={() => setShowRejectedPanel(true)}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#1557D8] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1146B0]"
                  >
                    View Candidate Pool
                  </button>
                </div>
              ) : (
                <LoadingOverlay
                  loading={isLoadingShortlisted}
                  label="Updating shortlist..."
                  className="rounded-xl"
                >
                  <div className="space-y-2.5">
                    {shortlisted.map((candidate, i) => (
                      <ShortlistedCard
                        key={candidate.id}
                        candidate={candidate}
                        onRemove={setRemoveConfirmId}
                        isFinalized={isFinalized}
                        index={i}
                        isRemoving={
                          actionState?.action === "remove" &&
                          actionState.targetId === candidate.id
                        }
                      />
                    ))}
                  </div>
                </LoadingOverlay>
              )}
            </section>

            {/* ── Candidate pool / rejected panel ─────────────────────────── */}
            <AnimatePresence>
              {showRejectedPanel && (
                <RejectedPanel
                  rejected={rejected}
                  selectedIds={selectedRejected}
                  topNValue={topNValue}
                  search={rejectedSearch}
                  isLoading={isLoadingRejected}
                  onClose={() => setShowRejectedPanel(false)}
                  onTopNChange={setTopNValue}
                  onApplyTopN={handleTopNShortlist}
                  onToggleSelect={toggleSelectRejected}
                  onBulkShortlist={handleBulkShortlist}
                  onClearSelection={clearSelectedRejected}
                  onManualShortlist={handleManualShortlist}
                  onSearchChange={setRejectedSearch}
                  activeAction={actionState}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* ── Modals ─────────────────────────────────────────────────────────── */}
      <RemoveConfirmModal
        candidateId={removeConfirmId}
        candidateName={removeConfirmName}
        isLoading={actionState?.action === "remove"}
        onConfirm={handleRemoveFromShortlist}
        onCancel={() => setRemoveConfirmId(null)}
      />

      <FinalizeModal
        isOpen={showFinalizeModal}
        stats={stats}
        isLoading={isFinalizing}
        onConfirm={handleFinalize}
        onCancel={() => setShowFinalizeModal(false)}
      />

      {/* ── Finalize bar (sticks to the bottom of the viewport) ────────────── */}
      <FinalizeBar
        stats={stats}
        isFinalized={isFinalized}
        onSaveDraft={handleSaveDraft}
        onFinalize={() => setShowFinalizeModal(true)}
        onScheduleInterviews={() =>
          router.push("/recruiter/interviews/invites")
        }
      />
    </div>
  );
}
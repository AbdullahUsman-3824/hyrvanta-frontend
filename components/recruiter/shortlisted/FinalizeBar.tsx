"use client";

import { CheckCircle, Save, CalendarPlus } from "lucide-react";
import type { FinalizeBarProps } from "@/lib/types/shortlist.types";

export default function FinalizeBar({
  stats,
  isFinalized,
  onSaveDraft,
  onFinalize,
  onScheduleInterviews,
}: FinalizeBarProps) {
  if (isFinalized) {
    return (
      <div className="sticky bottom-0 z-30 flex flex-col gap-3 bg-[#00B37E] px-4 py-3.5 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <CheckCircle size={18} className="text-white shrink-0" />
          <div className="min-w-0">
            <p className="font-syne text-[14px] font-semibold text-white leading-tight">
              Shortlist Finalized
            </p>
            <p className="text-white/70 text-[12px]">
              All candidates have been notified
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onScheduleInterviews}
          className="inline-flex w-full items-center justify-center gap-2 bg-white text-[#00B37E] px-5 py-2 rounded-xl font-syne text-[13px] font-semibold hover:bg-white/90 transition-colors sm:w-auto"
        >
          <CalendarPlus size={15} />
          Schedule Interviews
        </button>
      </div>
    );
  }

  const isDisabled = stats.totalShortlisted === 0;

  return (
    <div
      className="sticky bottom-0 z-30 flex flex-col gap-3 border-t border-[#E2E8F0] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-3.5"
      style={{ boxShadow: "0 -4px 16px rgba(0,0,0,0.06)" }}
    >
      {/* Left: minimal stat summary */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <div className="whitespace-nowrap">
          <span className="font-syne text-[18px] font-bold text-[#0D1B2A]">
            {stats.totalShortlisted}
          </span>
          <span className="text-[#4A5568] text-[12px] ml-1.5">shortlisted</span>
        </div>

        <div className="hidden h-6 w-px bg-[#E2E8F0] sm:block" />

        <div className="flex flex-wrap items-center gap-x-3 text-[12px] text-[#4A5568]">
          <span className="whitespace-nowrap">
            <span className="font-medium text-[#0D1B2A]">{stats.aiSelected}</span> AI
          </span>
          <span>·</span>
          <span className="whitespace-nowrap">
            <span className="font-medium text-[#0D1B2A]">{stats.manuallyAdded}</span> manual
          </span>
          <span>·</span>
          <span className="whitespace-nowrap">
            <span className="font-medium text-[#0D1B2A]">{stats.totalRejected}</span> rejected
          </span>
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2.5 sm:shrink-0">
        <button
          onClick={onSaveDraft}
          className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-[13px] font-medium text-[#4A5568] transition-colors hover:border-[#1E6FFF] hover:text-[#1E6FFF] sm:flex-none"
        >
          <Save size={14} />
          Save Draft
        </button>

        <button
          onClick={onFinalize}
          disabled={isDisabled}
          className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap bg-[#047857] text-white px-5 py-2.5 rounded-xl font-syne text-[13px] font-semibold transition duration-200 sm:flex-none ${
            isDisabled
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-[#065F46]"
          }`}
        >
          <CheckCircle size={15} />
          Finalize · {stats.totalShortlisted}
        </button>
      </div>
    </div>
  );
}
"use client";

import { X, Search, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { Skeleton } from "@/components/ui/Skeleton";
import type { RejectedPanelProps } from "@/lib/types/shortlist.types";
import type { ActiveShortlistAction } from "@/hooks/useShortlist";
import RejectedCandidateRow from "./RejectedCandidateRow";
import BulkSelector from "./BulkSelector";

interface RejectedPanelExtendedProps extends RejectedPanelProps {
  activeAction?: ActiveShortlistAction | null;
}

export default function RejectedPanel({
  rejected,
  selectedIds,
  topNValue,
  search,
  isLoading,
  onClose,
  onTopNChange,
  onApplyTopN,
  onToggleSelect,
  onBulkShortlist,
  onClearSelection,
  onManualShortlist,
  onSearchChange,
  activeAction = null,
}: RejectedPanelExtendedProps) {
  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 16, opacity: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="w-full lg:w-[380px] lg:shrink-0 flex flex-col max-h-[70vh] lg:max-h-[calc(100vh-190px)] overflow-hidden border-t border-[#E2E8F0] pt-4 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0"
    >
      {/* Header — lighter, less imposing */}
      <div className="pb-3 border-b border-[#F0F4FA] flex items-center justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-syne text-[14px] font-semibold text-[#0D1B2A]">
              Candidate Pool
            </span>
            <span className="bg-[#F4F7FF] text-[#4A5568] text-[11px] rounded-full px-2 py-0.5 font-medium">
              {rejected.length}
            </span>
          </div>
          <p className="text-[#4A5568] text-[12px] mt-0.5">
            Manually add candidates the AI missed
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#4A5568] hover:bg-[#F4F7FF] hover:text-[#0D1B2A] transition-colors"
          aria-label="Close panel"
        >
          <X size={15} />
        </button>
      </div>

      {/* Search */}
      <div className="py-2.5 border-b border-[#F0F4FA] shrink-0">
        <div className="bg-[#F8FAFF] rounded-lg px-3 py-2 flex items-center gap-2 focus-within:ring-2 focus-within:ring-[#1557D8]/40">
          <Search size={14} className="text-[#4A5568] shrink-0" />
          <input
            type="search"
            aria-label="Search rejected candidates"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="text-[13px] bg-transparent outline-none w-full text-[#0D1B2A] placeholder:text-[#9AA5B8]"
          />
        </div>
      </div>

      {/* Bulk shortlist tools */}
      <div className="shrink-0">
        <BulkSelector
          topNValue={topNValue}
          selectedCount={selectedIds.length}
          onTopNChange={onTopNChange}
          onApplyTopN={onApplyTopN}
          onBulkShortlist={onBulkShortlist}
          onClearSelection={onClearSelection}
          isApplyingTopN={activeAction?.action === "topN"}
          isBulkShortlisting={activeAction?.action === "bulk"}
        />
      </div>

      {/* Candidate rows */}
      <div className="flex-1 overflow-y-auto py-1">
        {isLoading && rejected.length === 0 ? (
          <div className="space-y-3 py-2 px-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="h-3.5 w-3.5 shrink-0 rounded" />
                <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3 w-2/3" />
                  <Skeleton className="h-2.5 w-1/2" />
                </div>
                <Skeleton className="h-5 w-12 shrink-0 rounded" />
              </div>
            ))}
          </div>
        ) : rejected.length === 0 ? (
          <div className="py-10 text-center">
            <div className="w-10 h-10 bg-[#E1F5EE] rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle size={18} className="text-[#00B37E]" />
            </div>
            <p className="text-[#0D1B2A] text-[13px] font-medium">
              All caught up
            </p>
            <p className="text-[#4A5568] text-[12px] mt-1">
              {search
                ? "No candidates match your search"
                : "No candidates in the pool"}
            </p>
          </div>
        ) : (
          <LoadingOverlay
            loading={isLoading}
            label="Loading pool…"
            className="min-h-[120px]"
          >
            <div className="divide-y divide-[#F0F4FA]">
              {rejected.map((candidate) => (
                <RejectedCandidateRow
                  key={candidate.id}
                  candidate={candidate}
                  isSelected={selectedIds.includes(candidate.id)}
                  onSelect={onToggleSelect}
                  onShortlist={onManualShortlist}
                  isAdding={
                    activeAction?.action === "manual" &&
                    activeAction.targetId === candidate.id
                  }
                />
              ))}
            </div>
          </LoadingOverlay>
        )}
      </div>
    </motion.div>
  );
}

"use client";

import { Plus, User } from "lucide-react";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { getScoreTextColor } from "@/lib/helpers/shortlist.helpers";
import { REJECTED_SOURCE_LABELS } from "@/lib/constants/shortlist.constants";
import type { RejectedCandidateRowProps } from "@/lib/types/shortlist.types";
import Image from "next/image";

interface RejectedCandidateRowExtendedProps extends RejectedCandidateRowProps {
  isAdding?: boolean;
}

export default function RejectedCandidateRow({
  candidate,
  isSelected,
  onSelect,
  onShortlist,
  isAdding = false,
}: RejectedCandidateRowExtendedProps) {
  const scoreColor = getScoreTextColor(candidate.matchScore);

  return (
    <div
      className={`px-2 py-2.5 flex items-center gap-3 transition duration-150 ${
        isSelected ? "bg-[#FAFCFF]" : "hover:bg-[#F8FAFF]"
      }`}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={isSelected}
        disabled={isAdding}
        onChange={() => onSelect(candidate.id)}
        className="w-3.5 h-3.5 rounded accent-[#1E6FFF] shrink-0 cursor-pointer disabled:cursor-not-allowed"
        aria-label={`Select ${candidate.name}`}
      />

      {/* Avatar */}
      <div
        className={`bg-gradient-to-br ${candidate.avatarColor} w-8 h-8 rounded-full flex items-center justify-center shrink-0`}
      >
        {candidate.avatarUrl ? (
          <Image
            src={candidate.avatarUrl}
            alt={candidate.name}
            width={32}
            height={32}
            unoptimized
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          <User className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-[#0D1B2A] truncate leading-tight">
          {candidate.name}
        </p>
        <p className="text-[11px] text-[#4A5568] truncate mt-0.5">
          {candidate.role}
        </p>
        <span className="inline-block mt-1 px-1.5 py-px rounded text-[10px] font-medium bg-[#F4F7FF] text-[#4A5568]">
          {REJECTED_SOURCE_LABELS[candidate.rejectedSource]}
        </span>
      </div>

      {/* Score + action */}
      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <span className={`font-syne text-[13px] font-semibold ${scoreColor}`}>
          {candidate.matchScore}%
        </span>
        <button
          onClick={() => onShortlist(candidate.id)}
          disabled={isAdding}
          className="inline-flex items-center gap-1 bg-white text-[#1557D8] text-[11px] px-2.5 py-1 rounded-lg font-medium border border-[#D0E1FF] hover:bg-[#1E6FFF] hover:text-white hover:border-[#1E6FFF] transition duration-150 disabled:cursor-not-allowed disabled:opacity-60"
          aria-label={`Shortlist ${candidate.name}`}
        >
          {isAdding ? (
            <ButtonLoader label="Adding..." />
          ) : (
            <>
              <Plus size={11} />
              Add
            </>
          )}
        </button>
      </div>
    </div>
  );
}

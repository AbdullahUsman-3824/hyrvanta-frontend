"use client";

import { ScanSearch, User, X } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import {
  getCardBorderClass,
  getScoreBadgeClasses,
  getSourceBadgeClasses,
} from "@/lib/helpers/shortlist.helpers";
import { SOURCE_LABELS } from "@/lib/constants/shortlist.constants";
import type { ShortlistedCardProps } from "@/lib/types/shortlist.types";

interface ShortlistedCardExtendedProps extends ShortlistedCardProps {
  index?: number;
  isRemoving?: boolean;
}

export default function ShortlistedCard({
  candidate,
  onRemove,
  isFinalized,
  index = 0,
  isRemoving = false,
}: ShortlistedCardExtendedProps) {
  const borderClass = getCardBorderClass(candidate.source);
  const scoreBadge = getScoreBadgeClasses(candidate.matchScore);
  const sourceBadge = getSourceBadgeClasses(candidate.source);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.2 }}
      className={`bg-white rounded-xl border border-[#E2E8F0] px-4 py-3.5 flex items-center gap-4 hover:shadow-sm transition duration-200 ${borderClass}`}
    >
      {/* Avatar */}
      <div
        className={`bg-gradient-to-br ${candidate.avatarColor} w-10 h-10 rounded-full flex items-center justify-center shrink-0 overflow-hidden text-white`}
      >
        {candidate.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={candidate.avatarUrl}
            alt={candidate.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <User className="h-5 w-5" />
        )}
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-syne text-[14px] font-semibold text-[#0D1B2A]">
            {candidate.name}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${sourceBadge}`}
          >
            {candidate.source === "ai_shortlisted" ? (
              <ScanSearch size={9} />
            ) : (
              <User size={9} />
            )}
            {SOURCE_LABELS[candidate.source]}
          </span>
        </div>

        <p className="text-[12px] text-[#4A5568] mt-0.5 truncate">
          {candidate.role} · {candidate.experience}
        </p>

        <div className="flex flex-wrap gap-1 mt-2">
          {candidate.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="bg-[#F4F7FF] text-[#4A5568] text-[11px] px-2 py-0.5 rounded-md"
            >
              {skill}
            </span>
          ))}
          {candidate.skills.length > 4 && (
            <span className="text-[#4A5568] text-[11px] px-1 py-0.5">
              +{candidate.skills.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Score + remove */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-lg font-syne text-[13px] font-bold ${scoreBadge}`}
        >
          {candidate.matchScore}%
        </span>

        {!isFinalized && (
          <button
            onClick={() => onRemove(candidate.id)}
            disabled={isRemoving}
            className="flex items-center gap-1 text-[#4A5568] text-[11px] px-2 py-1 rounded-lg hover:bg-[#FFF0F0] hover:text-[#E63946] transition duration-150 disabled:cursor-not-allowed disabled:opacity-60"
            aria-label={`Remove ${candidate.name}`}
          >
            {isRemoving ? (
              <ButtonLoader label="Removing..." />
            ) : (
              <>
                <X size={11} />
                Remove
              </>
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
}

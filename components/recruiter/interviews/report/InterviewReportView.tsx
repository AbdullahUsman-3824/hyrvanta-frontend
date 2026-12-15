"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Spinner } from "@/components/ui/Spinner";
import type { InterviewReport } from "@/types/interview.types";
import QuestionAnswerCard from "./QuestionAnswerCard";
import ScoreRing from "./ScoreRing";
import {
  formatDateTime,
  formatDuration,
  getReportState,
  recommendationTone,
  secondsBetween,
} from "./reportUtils";

interface InterviewReportViewProps {
  report: InterviewReport;
  isHired: boolean;
  onHire: () => void;
}

export default function InterviewReportView({
  report,
  isHired,
  onHire,
}: InterviewReportViewProps) {
  const state = getReportState(report);
  const canHire = state === "ready" || state === "partial";
  const recommendation = recommendationTone(report.recommendation);
  const { candidate } = report;
  const { overallScore, overallMaxScore, overallPercentage } = report.scores;
  const answered = report.questions.filter((q) => !!q.answer).length;
  const timeTaken = secondsBetween(report.startedAt, report.submittedAt);

  return (
    <div className="space-y-5">
      <Link
        href="/recruiter/interviews"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A5568] hover:text-[#1E6FFF]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to interviews
      </Link>

      {/* Header + final score */}
      <section className="rounded-xl border border-slate/15 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#00A3B1]">
              Interview evaluation report
            </p>
            <h1 className="mt-1 font-syne text-2xl font-bold text-[#0D1B2A]">
              {candidate.fullName}
            </h1>
            <p className="text-sm text-slate-500">{candidate.email}</p>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
              {candidate.phone && (
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-600" />
                  {candidate.phone}
                </span>
              )}
              {candidate.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-600" />
                  {candidate.location}
                </span>
              )}
              {candidate.linkedinUrl && (
                <a
                  href={candidate.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#1557D8] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
              {candidate.portfolioUrl && (
                <a
                  href={candidate.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#1557D8] hover:underline"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Portfolio
                </a>
              )}
            </div>

            <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
              <div>
                <dt className="text-xs text-slate-600">Applied for</dt>
                <dd className="font-medium text-[#0D1B2A]">{report.job.title || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-600">Applied on</dt>
                <dd className="text-slate-600">{formatDateTime(report.appliedAt)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-600">Interview submitted</dt>
                <dd className="text-slate-600">
                  {formatDateTime(report.submittedAt ?? report.completedAt)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-600">Time taken</dt>
                <dd className="inline-flex items-center gap-1 text-slate-600">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(timeTaken)}
                </dd>
              </div>
              {report.questions.length > 0 && (
                <div>
                  <dt className="text-xs text-slate-600">Answered</dt>
                  <dd className="text-slate-600">
                    {answered} of {report.questions.length}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {overallPercentage != null && (
            <div className="flex items-center gap-5">
              <ScoreRing
                percentage={overallPercentage}
                score={overallScore}
                maxScore={overallMaxScore}
              />
              <div>
                <p className="text-xs text-slate-600">Final score</p>
                <span
                  className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${recommendation.box}`}
                >
                  {recommendation.label}
                </span>
                {state === "partial" && (
                  <p className="mt-2 text-xs text-[#854F0B]">Partial results</p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Evaluation still running / failed */}
      {(state === "processing" || state === "failed") && (
        <section
          className={`flex items-start gap-3 rounded-xl border p-5 text-sm ${
            state === "failed"
              ? "border-[#E63946]/30 bg-[#FDECEE] text-[#B42332]"
              : "border-[#FF9500]/30 bg-[#FFF3E0] text-[#854F0B]"
          }`}
        >
          {state === "failed" ? (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          ) : (
            <Spinner
              size="md"
              decorative
              className="mt-0.5 h-5 w-5 shrink-0"
            />
          )}
          <div className="min-w-0 flex-1 space-y-2.5">
            <p className="font-medium">
              {state === "failed"
                ? "Evaluation failed, so scores and a recommendation are not available for this interview."
                : "Answers are still being transcribed and evaluated. Scores and the recommendation will appear once evaluation finishes. Refresh this page in a moment."}
            </p>
            {state === "processing" && (
              <ProgressBar
                size="sm"
                label="Evaluation in progress"
                barClassName="bg-[#FF9500]"
              />
            )}
          </div>
        </section>
      )}

      {/* Overall feedback (only when the backend sends it) */}
      {report.feedback && (
        <section className="rounded-xl border border-slate/15 bg-white p-6">
          <h2 className="font-syne text-base font-semibold text-[#0D1B2A]">Overall feedback</h2>
          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {report.feedback}
          </p>
        </section>
      )}

      {/* Questions & answers */}
      <section className="space-y-3">
        <h2 className="font-syne text-lg font-semibold text-[#0D1B2A]">
          Questions &amp; answers
        </h2>
        {report.questions.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate/25 bg-white p-6 text-center text-sm text-slate-500">
            No questions are available for this interview yet.
          </p>
        ) : (
          report.questions.map((item) => (
            <QuestionAnswerCard key={item.questionId} item={item} />
          ))
        )}
      </section>

      {/* Recommendation + hire */}
      {canHire && (
        <section className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate/10 bg-white p-4 shadow-sm">
          <div>
            <p className="text-xs text-slate-600">Recommendation</p>
            <span
              className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${recommendation.box}`}
            >
              {recommendation.label}
            </span>
          </div>

          {isHired ? (
            <Link
              href="/recruiter/hired"
              className="inline-flex items-center gap-2 rounded-lg bg-[#E1F5EE] px-4 py-2.5 text-sm font-semibold text-[#0F6E56]"
            >
              <CheckCircle2 className="h-4 w-4" />
              Hired · View hired candidates
            </Link>
          ) : (
            <button
              type="button"
              onClick={onHire}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F8F5F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B7A50]"
            >
              <UserCheck className="h-4 w-4" />
              Hire candidate
            </button>
          )}
        </section>
      )}
    </div>
  );
}
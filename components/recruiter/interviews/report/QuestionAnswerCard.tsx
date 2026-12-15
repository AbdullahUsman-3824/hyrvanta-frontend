import {
  CheckCircle2,
  ChevronDown,
  Clock,
  MessageSquareQuote,
  SkipForward,
  ScanSearch,
  TrendingUp,
} from "lucide-react";
import { Spinner } from "@/components/ui/Spinner";
import type { InterviewReportQuestion } from "@/types/interview.types";
import { formatDuration, humanize, scoreTone } from "./reportUtils";

function AnswerBody({ item }: { item: InterviewReportQuestion }) {
  if (item.answer) {
    return (
      <p className="whitespace-pre-line text-sm leading-relaxed text-[#0D1B2A]">
        {item.answer}
      </p>
    );
  }

  const status = (item.answerStatus ?? "").toUpperCase();

  if (status.includes("SKIP")) {
    return (
      <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#854F0B]">
        <SkipForward className="h-4 w-4" />
        Question skipped
      </p>
    );
  }

  if (status && status !== "COMPLETED" && status !== "NOT_ANSWERED") {
    return (
      <p className="inline-flex items-center gap-1.5 text-sm text-[#854F0B]">
        <Spinner size="sm" decorative className="h-4 w-4" />
        Answer is still being processed ({humanize(status)})
      </p>
    );
  }

  return <p className="text-sm italic text-slate-500">No answer was submitted.</p>;
}

export default function QuestionAnswerCard({
  item,
}: {
  item: InterviewReportQuestion;
}) {
  const { score, maxScore, percentage } = item.score;
  const hasScore = score != null && maxScore != null;
  const tone = scoreTone(percentage ?? 0);
  const evaluating =
    !hasScore &&
    !!item.answer &&
    (item.evaluationStatus ?? "").toUpperCase() !== "FAILED";

  return (
    <article className="rounded-xl border border-slate/15 bg-white p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-semibold text-[#1557D8]">
            {item.order}
          </span>
          <div className="min-w-0">
            {item.category && (
              <p className="mb-0.5 text-xs font-semibold text-[#4A5568]">
                {humanize(item.category)}
              </p>
            )}
            <h3 className="text-[15px] font-semibold leading-snug text-[#0D1B2A]">
              {item.question}
            </h3>
          </div>
        </div>

        {hasScore ? (
          <div className={`shrink-0 rounded-lg px-3 py-1.5 text-center ${tone.soft}`}>
            <span className={`font-syne text-lg font-bold ${tone.text}`}>{score}</span>
            <span className="text-xs text-slate-500"> / {maxScore}</span>
          </div>
        ) : evaluating ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFF3E0] px-3 py-1 text-xs font-semibold text-[#854F0B]">
            <Spinner size="sm" decorative className="h-3.5 w-3.5" />
            Evaluating
          </span>
        ) : null}
      </header>

      <div className="mt-4 rounded-lg bg-[#F4F7FF] p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#4A5568]">
            <MessageSquareQuote className="h-3.5 w-3.5" />
            Candidate&apos;s answer
          </p>
          {item.durationSeconds != null && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {formatDuration(item.durationSeconds)}
            </span>
          )}
        </div>
        <AnswerBody item={item} />
      </div>

      {item.feedback && (
        <div className="mt-3 flex gap-2.5 rounded-lg border border-[#1E6FFF]/15 bg-[#F7FAFF] p-3.5">
          <ScanSearch className="mt-0.5 h-4 w-4 shrink-0 text-[#1557D8]" />
          <div>
            <p className="text-xs font-semibold text-[#1557D8]">
              AI feedback
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{item.feedback}</p>
          </div>
        </div>
      )}

      {(item.strengths.length > 0 || item.improvements.length > 0) && (
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {item.strengths.length > 0 && (
            <div className="rounded-lg bg-[#F0FAF6] p-3.5">
              <p className="mb-1.5 text-xs font-semibold text-[#0F6E56]">
                Strengths
              </p>
              <ul className="space-y-1 text-sm text-slate-600">
                {item.strengths.map((text) => (
                  <li key={text} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B37E]" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {item.improvements.length > 0 && (
            <div className="rounded-lg bg-[#FFF8EC] p-3.5">
              <p className="mb-1.5 text-xs font-semibold text-[#854F0B]">
                To improve
              </p>
              <ul className="space-y-1 text-sm text-slate-600">
                {item.improvements.map((text) => (
                  <li key={text} className="flex gap-2">
                    <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9500]" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {item.criteria.length > 0 && (
        <details className="group mt-3 rounded-lg border border-slate/15">
          <summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-sm font-medium text-[#0D1B2A]">
            Evaluation criteria ({item.criteria.length})
            <ChevronDown className="h-4 w-4 text-slate-600 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="divide-y divide-slate/10 border-t border-slate/10">
            {item.criteria.map((c) => (
              <li key={c.criterion} className="px-3.5 py-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#0D1B2A]">{c.criterion}</p>
                    {c.description && (
                      <p className="text-xs text-slate-500">{c.description}</p>
                    )}
                  </div>
                  {c.score != null && c.maxScore != null && (
                    <span className="shrink-0 text-sm font-semibold text-[#0D1B2A]">
                      {c.score}
                      <span className="font-normal text-slate-500"> / {c.maxScore}</span>
                    </span>
                  )}
                </div>
                {c.reason && (
                  <p className="mt-1 text-sm text-slate-600">{c.reason}</p>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}
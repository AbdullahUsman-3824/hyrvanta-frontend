"use client";

import { Briefcase, Users, Star, CalendarCheck, UserCheck } from "lucide-react";
import { useRecruiterDashboard } from "@/components/recruiter/dashboard/RecruiterDashboardData";
import { CardSkeleton } from "@/components/ui/CardSkeleton";
import { Skeleton } from "@/components/ui/Skeleton";

interface StatCardProps {
  icon: React.ReactNode;
  value: number | null;
  label: string;
  subText?: string;
}

function StatCard({ icon, value, label, subText }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-lg bg-surface">{icon}</div>
      </div>

      <div className="space-y-1">
        <p className="font-syne text-3xl font-semibold text-midnight tabular-nums">
          {value === null ? (
            <Skeleton className="inline-block h-8 w-12 align-middle" />
          ) : (
            value
          )}
        </p>
        <h3 className="text-slate text-sm font-medium">{label}</h3>
        {subText && (
          <p className="text-xs font-medium text-slate">{subText}</p>
        )}
      </div>
    </div>
  );
}

function percentOf(part: number, whole: number): string | undefined {
  if (whole === 0) return undefined;
  return `${Math.round((part / whole) * 100)}% of applicants`;
}

export default function StatsRow() {
  const { data, isLoading, error, reload } = useRecruiterDashboard();

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/20 bg-danger/10 p-4 text-sm text-red-700"
      >
        <span>Couldn&apos;t load your hiring numbers. {error}</span>
        <button
          type="button"
          onClick={reload}
          className="rounded-lg border border-danger/30 bg-white px-3 py-1.5 font-medium"
        >
          Try again
        </button>
      </div>
    );
  }

  if (isLoading && !data) {
    return (
      <CardSkeleton
        count={5}
        className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        label="Loading hiring numbers..."
      />
    );
  }

  const stats = isLoading ? null : data?.stats ?? null;

  const cards: StatCardProps[] = [
    {
      icon: <Briefcase className="w-5 h-5 text-primary-dark" />,
      value: stats?.activeJobs ?? null,
      label: "Active Job Posts",
      subText: stats ? `of ${stats.totalJobs} jobs` : undefined,
    },
    {
      icon: <Users className="w-5 h-5 text-cyan-800" />,
      value: stats?.totalApplicants ?? null,
      label: "Total Applicants",
      subText: stats
        ? stats.newApplicantsToday > 0
          ? `+${stats.newApplicantsToday} today`
          : "across all jobs"
        : undefined,
    },
    {
      icon: <Star className="w-5 h-5 text-amber-800" />,
      value: stats?.shortlisted ?? null,
      label: "Shortlisted",
      subText: stats
        ? percentOf(stats.shortlisted, stats.totalApplicants)
        : undefined,
    },
    {
      icon: <CalendarCheck className="w-5 h-5 text-green-800" />,
      value: stats?.interviewing ?? null,
      label: "In Interview Stage",
    },
    {
      icon: <UserCheck className="w-5 h-5 text-primary-dark" />,
      value: stats?.hired ?? null,
      label: "Hired",
      subText: stats
        ? stats.avgDaysToHire !== null
          ? `avg ${stats.avgDaysToHire} days to hire`
          : percentOf(stats.hired, stats.totalApplicants)
        : undefined,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  );
}

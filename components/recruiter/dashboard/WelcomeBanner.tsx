"use client";

import { Fragment, useMemo } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { useRecruiterDashboard } from "@/components/recruiter/dashboard/RecruiterDashboardData";

function greetingForHour(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function WelcomeBanner() {
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);
  const { data, isLoading, isMock } = useRecruiterDashboard();

  const displayName = useMemo(() => {
    const derivedNameFromEmail = user?.email?.split("@")[0];
    const sourceName =
      user?.fullName ?? user?.name ?? derivedNameFromEmail ?? "User";
    return sourceName.split(" ")[0] ?? sourceName;
  }, [user]);

  const greeting = greetingForHour(new Date().getHours());
  const stats = isLoading ? null : data?.stats ?? null;

  // Current counts per stage, from the same data as the stats row.
  const funnel = [
    {
      label: "Applicants",
      value: stats?.totalApplicants,
      ring: "w-16 h-16 bg-primary/20 border-primary",
      text: "text-primary text-sm",
    },
    {
      label: "Shortlisted",
      value: stats?.shortlisted,
      ring: "w-14 h-14 bg-warning/20 border-warning",
      text: "text-warning text-sm",
    },
    {
      label: "Interviewing",
      value: stats?.interviewing,
      ring: "w-12 h-12 bg-cyan/20 border-cyan",
      text: "text-cyan text-xs",
    },
    {
      label: "Hired",
      value: stats?.hired,
      ring: "w-10 h-10 bg-success/20 border-success",
      text: "text-success text-xs",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-linear-to-br from-midnight to-[#1A2E45] p-8"
    >
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left Content */}
        <div className="flex-1">
          {isMock && (
            <span className="mb-3 inline-block rounded-md border border-warning/40 bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning">
              Sample data: NEXT_PUBLIC_USE_MOCK_DASHBOARD is on
            </span>
          )}
          <h1 className="font-syne text-white text-2xl font-semibold mb-2">
            {greeting}, {displayName} 👋
          </h1>
          <p className="text-slate text-sm mb-6">
            Here&apos;s what&apos;s happening with your hiring today.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => router.push("/recruiter/jobs/post")}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-blue-600 text-midnight rounded-lg font-medium text-sm transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              Post a Job
            </button>
            <button
              onClick={() => router.push("/recruiter/applicants")}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg font-medium text-sm transition-colors"
            >
              <Users className="w-4 h-4" />
              View Applicants
            </button>
          </div>
        </div>

        {/* Right - Hiring funnel from current application counts */}
        {stats && (
          <div
            className="hidden lg:flex items-center gap-4"
            aria-label="Hiring funnel"
          >
            {funnel.map((stage, index) => (
              <Fragment key={stage.label}>
                {index > 0 && (
                  <svg
                    className="w-6 h-6 text-white/40"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`${stage.ring} rounded-full border-2 flex items-center justify-center`}
                  >
                    <span
                      className={`${stage.text} font-semibold tabular-nums`}
                    >
                      {stage.value}
                    </span>
                  </div>
                  <span className="text-white/60 text-xs font-medium">
                    {stage.label}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        )}
      </div>

    </motion.div>
  );
}

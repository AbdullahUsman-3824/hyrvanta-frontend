"use client";

import { RefreshCw, TriangleAlert } from "lucide-react";
import CompanyHeader from "@/components/recruiter/profile/view/CompanyHeader";
import AboutSection from "@/components/recruiter/profile/view/AboutSection";
import RecruiterDetails from "@/components/recruiter/profile/view/RecruiterDetails";
// import ActiveJobsPreview from "@/components/recruiter/profile/view/ActiveJobsPreview";
import { ProfileSkeleton } from "@/components/ui/ProfileSkeleton";
import {
  useGetCompaniesQuery,
  useGetCompanyStatsQuery,
} from "@/store/api/companyApi";

export default function RecruiterProfile() {
  const {
    data: companies,
    isLoading: isCompanyLoading,
    isError: isCompanyError,
    refetch: refetchCompanies,
  } = useGetCompaniesQuery();

  const company = companies?.[0] ?? null;
  const {
    data: stats,
    isLoading: isStatsLoading,
    isError: isStatsError,
    refetch: refetchStats,
  } = useGetCompanyStatsQuery(company?.id ?? "", { skip: !company?.id });

  const isInitialLoading = isCompanyLoading && !companies;
  const isLoading = isCompanyLoading || isStatsLoading;

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-350 mx-auto p-4 sm:p-6 space-y-6">
        {isInitialLoading ? (
          <div className="rounded-xl border border-slate/10 bg-white p-6">
            <ProfileSkeleton sections={2} label="Loading company profile..." />
          </div>
        ) : isCompanyError ? (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/20 bg-danger/10 p-5 text-sm text-red-700"
          >
            <div className="flex items-center gap-2">
              <TriangleAlert className="h-4 w-4" />
              <span>Couldn&apos;t load your company profile.</span>
            </div>
            <button
              type="button"
              onClick={() => void refetchCompanies()}
              className="inline-flex items-center gap-2 rounded-lg border border-danger/30 bg-white px-3 py-1.5 text-xs font-medium text-red-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </button>
          </div>
        ) : (
          <>
            {isStatsError && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-warning/20 bg-warning/10 p-4 text-sm text-amber-800"
              >
                <span>Couldn&apos;t load company stats.</span>
                <button
                  type="button"
                  onClick={() => void refetchStats()}
                  className="inline-flex items-center gap-2 rounded-lg border border-warning/30 bg-white px-3 py-1.5 text-xs font-medium text-amber-800"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Try again
                </button>
              </div>
            )}

            {/* Company Header */}
            <CompanyHeader
              isLoading={isLoading}
              company={company}
              stats={stats}
            />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - 2 cols */}
              <div className="lg:col-span-2 space-y-6">
                <AboutSection isLoading={isLoading} company={company} />
                {/* <ActiveJobsPreview /> */}
              </div>

              {/* Right Column - 1 col */}
              <div className="space-y-6">
                <RecruiterDetails />
                {/* <BrandingSection /> */}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Briefcase, Users, Zap, Building2 } from "lucide-react";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { ProfileSkeleton } from "@/components/ui/ProfileSkeleton";
import { useGetPublicCompanyQuery } from "@/store/api/companyApi";

type PublicCompanyDetailsSectionProps = {
  companySlug: string;
};

export default function PublicCompanyDetailsSection({
  companySlug,
}: PublicCompanyDetailsSectionProps) {
  const {
    data: company,
    isFetching: loading,
    error: queryError,
    refetch,
  } = useGetPublicCompanyQuery(companySlug);

  const error = queryError
    ? ((queryError as { message?: string }).message ??
      "Unable to load company details.")
    : null;

  if (loading && !company) {
    return (
      <main className="min-h-screen bg-surface px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <ProfileSkeleton
            sections={2}
            label="Loading company details..."
            className="py-2"
          />
        </div>
      </main>
    );
  }

  if (error || !company) {
    return (
      <main className="min-h-screen bg-surface px-6 py-8">
        <div className="mx-auto max-w-6xl rounded-xl border border-danger/20 bg-danger/5 px-6 py-10 text-sm text-danger">
          <p>{error ?? "Company not found."}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => void refetch()}
              className="font-medium text-danger underline"
            >
              Try again
            </button>
            <Link
              href="/companies"
              className="inline-block font-medium text-danger underline"
            >
              Back to companies
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-surface px-6 py-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/companies"
          className="mb-6 inline-flex text-sm font-medium text-slate hover:text-midnight"
        >
          ← Back to companies
        </Link>

        <LoadingOverlay loading={loading} label="Refreshing company details...">
          <div className="space-y-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary overflow-hidden">
                {company.logo?.trim() ? (
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Building2 className="h-8 w-8" />
                )}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                  Company Profile
                </p>
                <h1 className="mt-2 text-3xl font-bold text-midnight">
                  {company.name}
                </h1>
                <p className="mt-1 text-sm text-slate">
                  {company.industry} • {company.location}
                </p>
              </div>
            </div>

            <div className="grid gap-4 border-y border-slate/10 py-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-slate" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                    Location
                  </p>
                  <p className="mt-1 font-semibold text-midnight">
                    {company.location}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="h-4 w-4 shrink-0 text-slate" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                    Industry
                  </p>
                  <p className="mt-1 font-semibold text-midnight">
                    {company.industry}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 shrink-0 text-slate" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                    Company size
                  </p>
                  <p className="mt-1 font-semibold text-midnight">
                    {company.size}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="h-4 w-4 shrink-0 text-slate" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                    Open jobs
                  </p>
                  <p className="mt-1 font-semibold text-midnight">
                    {company.openJobsCount}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="max-w-3xl text-sm leading-7 text-slate">
                {company.description ?? "No company description available."}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {company.website ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary/90"
                  >
                    Visit website
                  </a>
                ) : null}

                <Link
                  href={`/companies/${company.slug}/jobs`}
                  className="inline-flex items-center rounded-lg border border-slate/20 px-4 py-2 text-sm font-medium text-midnight transition hover:border-primary/30 hover:bg-primary/5"
                >
                  View open jobs
                </Link>
              </div>
            </div>
          </div>
        </LoadingOverlay>
      </div>
    </main>
  );
}

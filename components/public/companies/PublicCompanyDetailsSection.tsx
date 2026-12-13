"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Briefcase, Users, Zap, Building2 } from "lucide-react";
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
  } = useGetPublicCompanyQuery(companySlug);

  const error = queryError
    ? ((queryError as { message?: string }).message ??
      "Unable to load company details.")
    : null;

  if (loading) {
    return (
      <main className="min-h-screen bg-surface px-6 py-8">
        <div className="mx-auto max-w-6xl rounded-xl border border-slate/20 bg-white p-6 shadow-sm">
          <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-6 h-32 animate-pulse rounded-xl bg-slate-100" />
        </div>
      </main>
    );
  }

  if (error || !company) {
    return (
      <main className="min-h-screen bg-surface px-6 py-8">
        <div className="mx-auto max-w-6xl rounded-xl border border-danger/20 bg-danger/5 px-6 py-10 text-sm text-danger">
          <p>{error ?? "Company not found."}</p>
          <Link
            href="/companies"
            className="mt-4 inline-block font-medium text-danger underline"
          >
            Back to companies
          </Link>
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

        <section className="overflow-hidden rounded-2xl border border-slate/20 bg-white shadow-sm">
          <div className="border-b border-slate/10 bg-surface p-6 sm:p-8">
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
          </div>

          <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
            <div className="rounded-xl border border-slate/10 bg-surface p-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                  Location
                </p>
              </div>
              <p className="mt-2 font-semibold text-midnight">
                {company.location}
              </p>
            </div>
            <div className="rounded-xl border border-slate/10 bg-surface p-4">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-slate" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                  Industry
                </p>
              </div>
              <p className="mt-2 font-semibold text-midnight">
                {company.industry}
              </p>
            </div>
            <div className="rounded-xl border border-slate/10 bg-surface p-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-slate" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                  Company size
                </p>
              </div>
              <p className="mt-2 font-semibold text-midnight">{company.size}</p>
            </div>
            <div className="rounded-xl border border-slate/10 bg-surface p-4">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-slate" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate">
                  Open jobs
                </p>
              </div>
              <p className="mt-2 font-semibold text-midnight">
                {company.openJobsCount}
              </p>
            </div>
          </div>

          <div className="px-6 pb-6 sm:px-8 sm:pb-8">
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
        </section>
      </div>
    </main>
  );
}

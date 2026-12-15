"use client";

import { motion } from "framer-motion";
import {
  Globe,
  MapPin,
  Edit,
  Eye,
  CheckCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import type { Company, CompanyStats } from "@/types/company.types";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/Skeleton";

export default function CompanyHeader({
  isLoading,
  company,
  stats,
}: {
  isLoading: boolean;
  company: Company | null;
  stats?: CompanyStats;
}) {
  const router = useRouter();

  if (isLoading) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-live="polite"
        className="overflow-hidden rounded-2xl bg-linear-to-br from-midnight to-[#1A2E45] p-8"
      >
        <span className="sr-only">Loading company profile...</span>
        <div aria-hidden="true" className="space-y-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-5">
              <Skeleton className="h-16 w-16 shrink-0 rounded-full bg-white/15 sm:h-20 sm:w-20" />
              <div className="space-y-3">
                <Skeleton className="h-7 w-48 bg-white/15" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-24 rounded-full bg-white/10" />
                  <Skeleton className="h-6 w-28 rounded-full bg-white/10" />
                </div>
                <Skeleton className="h-4 w-56 bg-white/10" />
              </div>
            </div>
            <div className="flex gap-3">
              <Skeleton className="h-10 w-32 rounded-lg bg-white/10" />
              <Skeleton className="h-10 w-44 rounded-lg bg-white/10" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <Skeleton className="h-7 w-12 bg-white/15" />
                <Skeleton className="h-3 w-20 bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="rounded-xl border border-slate/10 bg-white p-8 text-center">
        <h2 className="text-xl font-bold text-midnight mb-4">
          No Company Profile
        </h2>
        <p className="text-slate mb-6">
          You haven&apos;t set up a company profile yet.
        </p>
        <button
          onClick={() => router.push("/company-setup")}
          className="px-5 py-2.5 bg-primary text-midnight rounded-lg font-medium"
        >
          Set Up Company Profile
        </button>
      </div>
    );
  }

  const getCompanySize = (size?: string) =>
    ({
      STARTUP_1_10: "1-10",
      SMALL_11_50: "11-50",
      MEDIUM_51_200: "51-200",
      LARGE_201_500: "201-500",
      ENTERPRISE_500_PLUS: "500+",
    })[size ?? ""] ?? "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-linear-to-br from-midnight to-[#1A2E45] p-8"
    >
      <div className="relative z-10">
        {/* Top Section - Company Info & Actions */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6 mb-8">
          {/* Left - Company Info */}
          <div className="flex w-full min-w-0 items-start gap-4 sm:gap-6 lg:w-auto">
            {/* Company Logo */}
            <Link
              href="/recruiter/profile/edit?tab=branding"
              aria-label="Change company logo"
              className="group relative shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              {company.logo ? (
                <Image
                  src={company.logo}
                  alt={`${company.name} Logo`}
                  width={80}
                  height={80}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1E3A5F] flex items-center justify-center">
                  <span className="text-white font-syne font-bold text-2xl">
                    {company.name.substring(0, 2)}
                  </span>
                </div>
              )}

              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Edit className="w-5 h-5 text-white" />
              </span>
            </Link>

            {/* Company Details */}
            <div className="min-w-0 flex-1">
              <h1 className="font-syne text-white text-2xl sm:text-3xl font-semibold mb-2 break-words">
                {company.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-cyan/20 border border-cyan/40 text-cyan text-xs font-medium rounded-full">
                  {company.industry}
                </span>

                {company.verificationStatus === "VERIFIED" && (
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-success/20 border border-success/40 text-success text-xs font-medium rounded-full">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Verified Company</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-slate">
                  {company.foundedYear && `Established ${company.foundedYear}`}

                  {company.foundedYear && company.size && " · "}

                  {company.size && `${getCompanySize(company.size)} employees`}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {company.website && (
                    <a
                      href={
                        company.website.startsWith("http")
                          ? company.website
                          : `https://${company.website}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 items-center gap-1.5 text-cyan hover:text-cyan/80 transition-colors break-all"
                    >
                      <Globe className="w-4 h-4" />
                      {company.website.replace(/^https?:\/\//, "")}
                    </a>
                  )}
                  {company.location && (
                    <span className="flex items-center gap-1.5 text-slate">
                      <MapPin className="w-4 h-4" />
                      {company.location}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Actions */}
          {/* Right - Actions */}
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <button
              onClick={() => router.push("/recruiter/profile/edit")}
              className="flex flex-1 items-center justify-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/80 text-midnight rounded-lg font-medium text-sm transition-colors sm:flex-none"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
            <button
              onClick={() =>
                window.open(`/companies/${company.slug}`, "_blank")
              }
              className="flex flex-1 items-center justify-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg font-medium text-sm transition-colors sm:flex-none"
            >
              <Eye className="w-4 h-4" />
              Preview Public Profile
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
          {[
            { label: "Active jobs", value: stats?.activeJobs },
            { label: "Applicants", value: stats?.totalApplicants },
            { label: "Hires", value: stats?.totalHires },
            {
              label: "Avg days to hire",
              value:
                stats?.avgTimeToHireDays === null
                  ? "No hires yet"
                  : stats?.avgTimeToHireDays,
            },
          ].map((item) => (
            <div key={item.label} className="flex flex-col-reverse text-center">
              <dt className="text-slate-300 text-xs">{item.label}</dt>
              <dd className="text-white text-2xl font-bold mb-1 tabular-nums">
                {item.value ?? "–"}
              </dd>
            </div>
          ))}
        </dl>
      </div>

    </motion.div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  Bell,
  ChevronDown,
  ChevronRight,
  Building2,
  Settings,
  LogOut,
  Plus,
  User,
} from "lucide-react";
import { authRepository } from "@/repositories/auth.repository";
import { useAppSelector } from "@/store/hooks";
import { useGetCompaniesQuery } from "@/store/api/companyApi";
import { Skeleton } from "@/components/ui/Skeleton";

interface RecruiterTopNavProps {
  onMenuClick: () => void;
}

const sectionLabels: Record<string, string> = {
  "/recruiter/jobs": "My Job Posts",
  "/recruiter/jobs/post": "Post a Job",
  "/recruiter/applicants": "Applicants",
  "/recruiter/applicants/bulk-upload": "Bulk Upload",
  "/recruiter/shortlisted": "Shortlisted",
  "/recruiter/interviews": "Interviews",
  "/recruiter/interviews/invites": "Send Invites",
  "/recruiter/interviews/schedule": "Schedule Interviews",
  "/recruiter/hired": "Hired Candidates",
  "/recruiter/profile": "Company Profile",
  "/recruiter/profile/edit": "Edit Company Profile",
  "/recruiter/settings": "Settings",
};

function getSectionLabel(pathname: string): string {
  if (sectionLabels[pathname]) return sectionLabels[pathname];
  if (pathname.startsWith("/recruiter/jobs/")) {
    return pathname.endsWith("/edit")
      ? "Edit Job"
      : pathname.endsWith("/ranking")
        ? "Job Ranking"
        : "Job Details";
  }
  if (pathname.startsWith("/recruiter/applicants/")) return "Application Details";
  if (pathname.endsWith("/report")) return "Interview Report";
  return "Recruiter Portal";
}

export default function RecruiterTopNav({ onMenuClick }: RecruiterTopNavProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboard = pathname === "/recruiter/dashboard" || pathname === "/recruiter";
  const { user: accountUser } = useAppSelector((state) => state.auth);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [logoErrorSrc, setLogoErrorSrc] = useState<string | null>(null);

  // Close either menu with Escape, matching the click-outside backdrop.
  useEffect(() => {
    if (!showNotifications && !showProfileDropdown) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowNotifications(false);
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showNotifications, showProfileDropdown]);

  const { data: companies, isLoading: companiesLoading } = useGetCompaniesQuery();
  const company = companies?.[0] ?? null;

  const accountName = useMemo(() => {
    const nameFromEmail = accountUser?.email?.split("@")[0];
    return (
      accountUser?.fullName ?? accountUser?.name ?? nameFromEmail ?? "User"
    );
  }, [accountUser]);

  const handleSignOut = async () => {
    await authRepository.logout();
    setShowProfileDropdown(false);
    router.push("/login");
  };

  const logoSrc = company?.logo ?? null;
  const showLogo = !!logoSrc && logoErrorSrc !== logoSrc;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200">
      <div className="h-full flex items-center justify-between px-6">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5 text-gray-700" />
          </button>
          {isDashboard ? (
            <h2 className="font-syne text-lg font-semibold text-midnight">
              Dashboard
            </h2>
          ) : (
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-sm"
            >
              <Link
                href="/recruiter/dashboard"
                className="text-slate/70 transition-colors hover:text-midnight"
              >
                Recruiter
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate/40" />
              <span className="font-medium text-midnight/80">
                {getSectionLabel(pathname)}
              </span>
            </nav>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Notifications"
              aria-expanded={showNotifications}
              aria-haspopup="dialog"
            >
              <Bell className="w-5 h-5 text-gray-700" />
            </button>

            {showNotifications && (
              <>
                <div
                  role="presentation"
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNotifications(false)}
                />
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden">
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="font-syne font-semibold text-midnight text-sm">
                      Notifications
                    </h3>
                  </div>
                  {/* No notifications API is wired up yet, so show an honest empty state
                      instead of sample items. */}
                  <p className="px-4 py-6 text-center text-sm text-slate">
                    You&apos;re all caught up. New applications and interview
                    updates will appear here.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Avatar + company dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="flex items-center gap-2 p-1.5 hover:bg-gray-100 rounded-xl transition-colors"
              aria-label="Account menu"
              aria-expanded={showProfileDropdown}
              aria-haspopup="menu"
            >
              {/* Avatar: company logo or user fallback */}
              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                {companiesLoading ? (
                  <Skeleton className="h-full w-full rounded-full" />
                ) : showLogo ? (
                  <Image
                    src={logoSrc!}
                    alt={company!.name}
                    width={32}
                    height={32}
                    unoptimized
                    className="w-full h-full object-cover"
                    onError={() => setLogoErrorSrc(logoSrc)}
                  />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-primary to-cyan flex items-center justify-center text-white">
                    {company ? (
                      <Building2 className="w-4 h-4" />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                  </div>
                )}
              </div>

              {/* Name area */}
              <div className="hidden md:flex flex-col items-start leading-tight">
                {companiesLoading ? (
                  <div className="space-y-1.5">
                    <Skeleton className="h-3.5 w-24" />
                    <Skeleton className="h-2.5 w-16" />
                  </div>
                ) : company ? (
                  <>
                    <span className="text-sm font-semibold text-midnight">
                      {company.name}
                    </span>
                    {company.industry && (
                      <span className="text-xs text-slate">
                        {company.industry}
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <span className="text-sm font-semibold text-midnight">
                      {accountName.split(" ")[0]}
                    </span>
                    <span className="text-xs text-slate/60">
                      No company yet
                    </span>
                  </>
                )}
              </div>

              <ChevronDown
                className={`hidden md:block w-4 h-4 text-slate/60 transition-transform ${
                  showProfileDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {showProfileDropdown && (
              <>
                <div
                  role="presentation"
                  className="fixed inset-0 z-40"
                  onClick={() => setShowProfileDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-lg border border-gray-200 z-50 py-1 overflow-hidden">
                  {/* Company header */}
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-linear-to-br from-primary to-cyan flex items-center justify-center shrink-0 text-white">
                        <User className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-midnight">
                          {accountName}
                        </p>
                        <p
                          className="truncate text-xs text-slate/60"
                          title={accountUser?.email}
                        >
                          {accountUser?.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Menu items */}
                  {company ? (
                    <Link
                      href="/recruiter/profile"
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      <Building2 className="w-4 h-4 text-slate" />
                      <span className="text-sm text-midnight">
                        Company Profile
                      </span>
                    </Link>
                  ) : (
                    <Link
                      href="/company-setup"
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary/5 transition-colors group"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Plus className="w-2.5 h-2.5 text-primary-dark" />
                      </div>
                      <span className="text-sm text-primary-dark font-medium">
                        Set up company
                      </span>
                    </Link>
                  )}

                  <Link
                    href="/recruiter/settings"
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowProfileDropdown(false)}
                  >
                    <Settings className="w-4 h-4 text-slate" />
                    <span className="text-sm text-midnight">Settings</span>
                  </Link>

                  <div className="border-t border-gray-100 my-1" />

                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-red-500">Sign out</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

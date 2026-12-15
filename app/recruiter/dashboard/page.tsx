import CompanyGuard from "@/components/recruiter/CompanyGuard";
import WelcomeBanner from "@/components/recruiter/dashboard/WelcomeBanner";
import StatsRow from "@/components/recruiter/dashboard/StatsRow";
import ActiveJobsOverview from "@/components/recruiter/dashboard/ActiveJobsOverview";
import RecentApplications from "@/components/recruiter/dashboard/RecentApplications";
import { RecruiterDashboardDataProvider } from "@/components/recruiter/dashboard/RecruiterDashboardData";

export default function RecruiterDashboard() {
  return (
    <CompanyGuard featureHint="recruiter dashboard">
      <div className="min-h-screen bg-surface">
        <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6">
          {/* Shared dashboard data (real API, or sample data when
              NEXT_PUBLIC_USE_MOCK_DASHBOARD=true) */}
          <RecruiterDashboardDataProvider>
            {/* Welcome Banner */}
            <WelcomeBanner />

            {/* Stats Row */}
            <StatsRow />

            {/* Active Jobs & Recent Applications */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ActiveJobsOverview />
              <RecentApplications />
            </div>
          </RecruiterDashboardDataProvider>
        </div>
      </div>
    </CompanyGuard>
  );
}

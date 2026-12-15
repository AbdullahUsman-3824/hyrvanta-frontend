// services/dashboard.service.ts
import { apiRequest } from "@/lib/api-client";
import { API } from "@/constants/api";
import type { RecruiterDashboardData } from "@/services/mock/dashboard.mock";

// Callers that ask while a request is already running share it. This keeps the
// dashboard at one request even when React Strict Mode runs effects twice in dev.
let inFlight: Promise<RecruiterDashboardData> | null = null;

/** One request: counts, active jobs and recent applications, aggregated by the backend. */
export function getRecruiterDashboard(): Promise<RecruiterDashboardData> {
  if (!inFlight) {
    inFlight = apiRequest<RecruiterDashboardData>(API.dashboard.recruiter, {
      method: "GET",
    }).finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { getRecruiterDashboard } from "@/services/dashboard.service";
import {
  getMockDashboardData,
  shouldUseMockDashboard,
  type RecruiterDashboardData,
} from "@/services/mock/dashboard.mock";

interface DashboardState {
  data: RecruiterDashboardData | null;
  isLoading: boolean;
  error: string | null;
  isMock: boolean;
  reload: () => void;
}

const RecruiterDashboardContext = createContext<DashboardState | null>(null);

export function RecruiterDashboardDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMock = shouldUseMockDashboard();
  const [data, setData] = useState<RecruiterDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        setIsLoading(true);
        setError(null);
        const next = isMock ? getMockDashboardData() : await getRecruiterDashboard();
        if (isMounted) setData(next);
      } catch (requestError) {
        if (!isMounted) return;
        setData(null);
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load your hiring numbers.",
        );
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void load();

    return () => {
      isMounted = false;
    };
  }, [isMock, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return (
    <RecruiterDashboardContext.Provider
      value={{ data, isLoading, error, isMock, reload }}
    >
      {children}
    </RecruiterDashboardContext.Provider>
  );
}

export function useRecruiterDashboard(): DashboardState {
  const context = useContext(RecruiterDashboardContext);
  if (!context) {
    throw new Error(
      "useRecruiterDashboard must be used inside RecruiterDashboardDataProvider",
    );
  }
  return context;
}

"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Settings, Shield, AlertTriangle } from "lucide-react";
import AccountTab from "@/components/recruiter/settings/AccountTab";
import SecurityTab from "@/components/recruiter/settings/SecurityTab";
import DangerZoneTab from "@/components/recruiter/settings/DangerZoneTab";

type TabID = "account" | "security" | "danger";

const tabs: { id: TabID; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "account", label: "Account", icon: Settings },
  { id: "security", label: "Security", icon: Shield },
  { id: "danger", label: "Danger Zone", icon: AlertTriangle },
];

export default function RecruiterSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabID>("account");

  const ActiveComponent = useMemo(() => {
    switch (activeTab) {
      case "security":
        return <SecurityTab />;
      case "danger":
        return <DangerZoneTab />;
      case "account":
      default:
        return <AccountTab />;
    }
  }, [activeTab]);

  return (
    <section className="space-y-6 bg-surface p-4 md:p-6">
      <header className="rounded-2xl bg-white p-6 shadow-sm shadow-midnight/5">
        <h1 className="font-syne text-2xl font-semibold text-midnight">Settings</h1>
        <p className="mt-1 text-sm text-slate-700">
          Your account details, password, and account removal.
        </p>
      </header>

      <div className="rounded-2xl bg-white p-4 shadow-sm shadow-midnight/5 lg:hidden">
        <label
          htmlFor="settings-section-select"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Settings section
        </label>
        <select
          id="settings-section-select"
          value={activeTab}
          onChange={(event) => setActiveTab(event.target.value as TabID)}
          className="w-full rounded-xl border border-light bg-surface px-4 py-3 text-sm font-semibold text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id}>
              {tab.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        <aside className="hidden rounded-2xl bg-white p-4 shadow-sm shadow-midnight/5 lg:block">
          <div className="flex flex-wrap gap-2" aria-label="Settings sections">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-midnight shadow-sm"
                      : "border-light bg-surface text-slate-700 hover:border-primary/30 hover:text-midnight"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="rounded-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {ActiveComponent}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useId, useMemo, useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { authRepository } from "@/repositories/auth.repository";
import { userService } from "@/services/user.service";
import Toast from "@/components/ui/Toast";
import ButtonLoader from "@/components/ui/ButtonLoader";

type ToastState = {
  message: string;
  type: "success" | "error" | "info";
} | null;

const inputClass =
  "w-full rounded-lg border border-slate/30 px-3 py-2 text-sm text-midnight focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 md:w-80";

export default function AccountTab() {
  const { user } = useAppSelector((state) => state.auth);
  const nameId = useId();
  const phoneId = useId();
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [loadedUser, setLoadedUser] = useState(user);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const closeToast = useCallback(() => setToast(null), []);

  // Refill the form when the signed-in profile arrives or is refreshed.
  if (user !== loadedUser) {
    setLoadedUser(user);
    setFullName(user?.fullName ?? "");
    setPhone(user?.phone ?? "");
  }

  const initials = useMemo(() => {
    const source = user?.fullName ?? user?.email ?? "";
    return (
      source
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("") || "?"
    );
  }, [user]);

  const handleSave = async () => {
    if (!user?.id || saving) return;
    setSaving(true);
    try {
      await userService.updateUser(user.id, {
        fullName: fullName.trim() || undefined,
        phone: phone.trim() || undefined,
      });
      await authRepository.refreshProfile();
      setToast({ message: "Account details saved.", type: "success" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not save your details.";
      setToast({ message, type: "error" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          isVisible={!!toast}
          onClose={closeToast}
        />
      )}

      <section className="border-b border-slate/20 pb-4">
        <div className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-midnight font-syne text-xl font-bold text-white"
          >
            {initials}
          </div>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-midnight">
              {user?.fullName ?? "Your account"}
            </p>
            <p className="text-sm text-slate-700">
              {user?.email ?? "No email on file"}
            </p>
          </div>
        </div>
      </section>

      <form
        className="pb-2"
        onSubmit={(event) => {
          event.preventDefault();
          void handleSave();
        }}
      >
        <div className="flex flex-col gap-2 border-b border-slate/20 py-4 md:flex-row md:items-center md:justify-between">
          <label htmlFor={nameId} className="font-semibold text-midnight">
            Full name
          </label>
          <input
            id={nameId}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            autoComplete="name"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <label htmlFor={phoneId} className="font-semibold text-midnight">
              Phone
            </label>
            <p className="text-sm text-slate-700">
              Used for interview and candidate alerts.
            </p>
          </div>
          <input
            id={phoneId}
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+923001234567"
            autoComplete="tel"
            className={inputClass}
          />
        </div>

        <p className="text-sm text-slate-700">
          To change your email address, contact support.
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            aria-busy={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-midnight transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? <ButtonLoader label="Saving..." /> : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

"use client";

import { useCallback, useId, useMemo, useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { userService } from "@/services/user.service";
import Toast from "@/components/ui/Toast";
import ButtonLoader from "@/components/ui/ButtonLoader";

type ToastState = {
  message: string;
  type: "success" | "error" | "info";
} | null;

type PasswordField = "current" | "next" | "confirm";

const FIELDS: { key: PasswordField; label: string; autoComplete: string }[] = [
  { key: "current", label: "Current password", autoComplete: "current-password" },
  { key: "next", label: "New password", autoComplete: "new-password" },
  { key: "confirm", label: "Confirm new password", autoComplete: "new-password" },
];

const STRENGTH_LABELS = ["Too short", "Weak", "Fair", "Strong", "Very strong"];

export default function SecurityTab() {
  const { user } = useAppSelector((state) => state.auth);
  const baseId = useId();
  const [passwords, setPasswords] = useState<Record<PasswordField, string>>({
    current: "",
    next: "",
    confirm: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const closeToast = useCallback(() => setToast(null), []);

  const passwordStrength = useMemo(() => {
    const value = passwords.next;
    if (value.length < 8) return 0;
    let score = 1;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
    if (/[0-9]/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;
    return score;
  }, [passwords.next]);

  const handleChangePassword = async () => {
    if (saving) return;
    setError(null);
    if (passwords.next.length < 8) {
      setError("The new password must be at least 8 characters.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setError("The new passwords don't match.");
      return;
    }
    if (!user?.id) {
      setError("Your session has expired. Sign in again.");
      return;
    }
    setSaving(true);
    try {
      await userService.changePassword(user.id, {
        currentPassword: passwords.current,
        newPassword: passwords.next,
      });
      setToast({ message: "Password updated.", type: "success" });
      setPasswords({ current: "", next: "", confirm: "" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update the password.",
      );
    } finally {
      setSaving(false);
    }
  };

  const errorId = `${baseId}-error`;
  const strengthId = `${baseId}-strength`;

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

      <form
        className="pb-2"
        onSubmit={(event) => {
          event.preventDefault();
          void handleChangePassword();
        }}
      >
        <h2 className="text-lg font-semibold text-midnight">Change password</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {FIELDS.map((field) => {
            const id = `${baseId}-${field.key}`;
            return (
              <div key={field.key} className="flex flex-col gap-2">
                <label htmlFor={id} className="text-sm font-medium text-midnight">
                  {field.label}
                </label>
                <input
                  id={id}
                  type="password"
                  autoComplete={field.autoComplete}
                  value={passwords[field.key]}
                  aria-invalid={Boolean(error)}
                  aria-describedby={
                    [
                      error ? errorId : null,
                      field.key === "next" ? strengthId : null,
                    ]
                      .filter(Boolean)
                      .join(" ") || undefined
                  }
                  onChange={(event) =>
                    setPasswords((prev) => ({
                      ...prev,
                      [field.key]: event.target.value,
                    }))
                  }
                  className="rounded-lg border border-slate/30 px-3 py-2 text-sm text-midnight focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                />
              </div>
            );
          })}
        </div>

        <p id={strengthId} className="mt-4 text-sm text-slate-700" aria-live="polite">
          {passwords.next
            ? `Strength: ${STRENGTH_LABELS[passwordStrength]}`
            : "Use at least 8 characters."}
        </p>

        {error && (
          <p id={errorId} role="alert" className="mt-3 text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={
              saving || !passwords.current || !passwords.next || !passwords.confirm
            }
            aria-busy={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-midnight transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? <ButtonLoader label="Updating..." /> : "Update password"}
          </button>
        </div>
      </form>
    </div>
  );
}

"use client";

import { CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";
import { useState } from "react";

export function AdminSecurityPanel() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all three password fields.");
      return;
    }
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setError(data.error || "Unable to update password.");
        return;
      }

      setSuccess(data.message || "Admin password updated securely.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError("Network error while changing password.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px] text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)]";

  return (
    <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 mt-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1">
            <ShieldCheck className="h-4 w-4" />
            <span>Account Security &amp; Brute-Force Protection</span>
          </div>
          <h3 className="text-[22px] mb-1">Update Admin Password</h3>
          <p className="text-[13px] opacity-75 mb-0">
            Login endpoint enforces rate limiting (5 failed tries / 15 mins per IP+email).
          </p>
        </div>
        <KeyRound className="h-5 w-5 text-[var(--primary-color)] shrink-0 hidden md:block" />
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-950/5 border-l-4 border-red-700 text-red-900 text-[13.5px]">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 px-4 py-3 bg-[var(--bg-dark-1)] text-white flex items-center gap-2.5 border-l-4 border-[var(--primary-color)] text-[13.5px]">
          <CheckCircle2 className="h-4 w-4 text-[var(--primary-color)] shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label
            htmlFor="sec-cur-pw"
            className="block text-[11px] uppercase tracking-wider font-semibold mb-1.5"
          >
            Current Password
          </label>
          <input
            id="sec-cur-pw"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="••••••••"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="sec-new-pw"
            className="block text-[11px] uppercase tracking-wider font-semibold mb-1.5"
          >
            New Password (8+ chars)
          </label>
          <input
            id="sec-new-pw"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="sec-conf-pw"
            className="block text-[11px] uppercase tracking-wider font-semibold mb-1.5"
          >
            Confirm New Password
          </label>
          <input
            id="sec-conf-pw"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 h-[43px] bg-[var(--bg-dark-1)] hover:bg-[var(--primary-color)] text-white text-[12px] uppercase tracking-wider font-semibold border-0 cursor-pointer transition-colors disabled:opacity-60"
        >
          {saving ? "Updating..." : "Change Password"}
        </button>
      </form>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface DonorItem {
  _id: string;
  name: string;
  bloodType: string;
  area: string;
  phone: string;
  status: string;
  createdAt?: string | Date;
}

interface AlertItem {
  id: string;
  createdAt: string;
  donorFirstName: string;
  donorBloodType: string;
  hospital: string;
  urgency: string;
  status: string;
}

interface AdminDashboardClientProps {
  pendingDonors: DonorItem[];
  verifiedDonors: DonorItem[];
  totalRequests: number;
  totalAlerts: number;
  verifiedCount: number;
  alerts: AlertItem[];
}

export default function AdminDashboardClient({
  pendingDonors,
  verifiedDonors,
  totalRequests,
  totalAlerts,
  verifiedCount,
  alerts,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const goal = 500;
  const progressPercent = Math.min(100, Math.round((verifiedCount / goal) * 100));

  async function handleLogout() {
    setIsLoggingOut(true);
    setActionError(null);
    try {
      const res = await fetch("/api/admin/logout", { method: "POST" });
      if (res.ok) {
        router.push("/admin/login");
        router.refresh();
      } else {
        setActionError("Failed to log out. Please try again.");
        setIsLoggingOut(false);
      }
    } catch {
      setActionError("An unexpected error occurred during logout.");
      setIsLoggingOut(false);
    }
  }

  async function handleVerify(id: string) {
    setLoadingId(id);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/donors/${id}`, {
        method: "PATCH",
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setActionError(data.message || "Failed to verify donor.");
      } else {
        router.refresh();
      }
    } catch {
      setActionError("An unexpected error occurred while verifying donor.");
    } finally {
      setLoadingId(null);
    }
  }

  async function handleConfirmReject(id: string) {
    setLoadingId(id);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/donors/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setActionError(data.message || "Failed to reject donor.");
      } else {
        setRejectingId(null);
        router.refresh();
      }
    } catch {
      setActionError("An unexpected error occurred while rejecting donor.");
    } finally {
      setLoadingId(null);
    }
  }

  function handleRejectClick(id: string) {
    setRejectingId(id);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Header with Title & Logout */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-base text-brand/85 sm:text-lg">
            Manage donor verification status, review emergency requests, and monitor community impact.
          </p>
        </div>
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex items-center justify-center rounded-2xl border border-cream-border bg-cream-soft px-5 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-cream-border focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-70 cursor-pointer self-start sm:self-auto"
        >
          {isLoggingOut ? "Logging out..." : "Log out"}
        </button>
      </div>

      {actionError && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-urgent/30 bg-cream px-4 py-3 text-sm font-medium text-urgent"
        >
          {actionError}
        </div>
      )}

      {/* Count Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 shadow-sm">
          <p className="text-sm font-semibold text-brand/75 uppercase tracking-wider">
            Pending Donors
          </p>
          <p className="mt-2 text-3xl font-bold text-brand">
            {pendingDonors.length}
          </p>
        </div>

        <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 shadow-sm">
          <p className="text-sm font-semibold text-brand/75 uppercase tracking-wider">
            Verified Donors
          </p>
          <p className="mt-2 text-3xl font-bold text-brand">
            {verifiedCount}
          </p>
        </div>

        <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 shadow-sm">
          <p className="text-sm font-semibold text-brand/75 uppercase tracking-wider">
            Total Requests
          </p>
          <p className="mt-2 text-3xl font-bold text-brand">
            {totalRequests}
          </p>
        </div>

        <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 shadow-sm">
          <p className="text-sm font-semibold text-brand/75 uppercase tracking-wider">
            Total Alerts
          </p>
          <p className="mt-2 text-3xl font-bold text-brand">
            {totalAlerts}
          </p>
        </div>
      </div>

      {/* Progress Bar Toward 500 Verified Donors */}
      <div className="mt-8 rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-brand">
              Goal Progress: Verified Donors
            </h2>
            <p className="text-sm text-brand/75 mt-1">
              Target: 500 verified volunteer donors across Kathmandu Valley
            </p>
          </div>
          <span className="text-lg font-bold text-brand">
            {verifiedCount} / {goal} ({progressPercent}%)
          </span>
        </div>
        <div className="mt-5 w-full bg-cream-border rounded-full h-4 overflow-hidden p-0.5">
          <div
            className="bg-brand h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
            role="progressbar"
            aria-valuenow={verifiedCount}
            aria-valuemin={0}
            aria-valuemax={goal}
          />
        </div>
      </div>

      {/* Pending Donors Table Section */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-brand">
            Pending Donor Approvals ({pendingDonors.length})
          </h2>
        </div>

        {pendingDonors.length === 0 ? (
          <div className="rounded-3xl border border-cream-border bg-cream-soft p-8 text-center text-brand/70 shadow-sm">
            No pending donor registrations to review at this moment.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-cream-border bg-cream-soft shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-cream-border text-xs font-semibold text-brand/70 uppercase tracking-wider bg-cream">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Blood Type</th>
                  <th className="px-6 py-4">Area</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-border text-sm text-brand">
                {pendingDonors.map((donor) => {
                  const isConfirmingReject = rejectingId === donor._id;
                  const isLoading = loadingId === donor._id;

                  return (
                    <tr key={donor._id} className="hover:bg-cream transition-colors">
                      <td className="px-6 py-4 font-semibold">{donor.name}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-brand text-cream">
                          {donor.bloodType}
                        </span>
                      </td>
                      <td className="px-6 py-4">{donor.area}</td>
                      <td className="px-6 py-4 font-mono">{donor.phone}</td>
                      <td className="px-6 py-4 text-right">
                        {isConfirmingReject ? (
                          <div className="flex items-center justify-end gap-2">
                            <span className="text-xs font-medium text-urgent">Reject?</span>
                            <button
                              onClick={() => handleConfirmReject(donor._id)}
                              disabled={isLoading}
                              className="rounded-xl bg-urgent px-3 py-1.5 text-xs font-semibold text-cream hover:bg-urgent-hover disabled:opacity-50 cursor-pointer"
                            >
                              {isLoading ? "..." : "Yes"}
                            </button>
                            <button
                              onClick={() => setRejectingId(null)}
                              disabled={isLoading}
                              className="rounded-xl border border-cream-border bg-cream px-3 py-1.5 text-xs font-semibold text-brand hover:bg-cream-border disabled:opacity-50 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleVerify(donor._id)}
                              disabled={isLoading}
                              className="rounded-xl bg-brand px-3.5 py-1.5 text-xs font-semibold text-cream hover:bg-brand-hover disabled:opacity-50 cursor-pointer"
                            >
                              {isLoading ? "..." : "Verify"}
                            </button>
                            <button
                              onClick={() => handleRejectClick(donor._id)}
                              disabled={isLoading}
                              className="rounded-xl border border-urgent/40 bg-cream px-3.5 py-1.5 text-xs font-semibold text-urgent hover:bg-urgent/10 disabled:opacity-50 cursor-pointer"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Verified Donors Directory Section */}
      <div className="mt-12 mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-brand">
            Verified Donors Directory ({verifiedDonors.length})
          </h2>
        </div>

        {verifiedDonors.length === 0 ? (
          <div className="rounded-3xl border border-cream-border bg-cream-soft p-8 text-center text-brand/70 shadow-sm">
            No verified donors in the directory yet.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-cream-border bg-cream-soft shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-cream-border text-xs font-semibold text-brand/70 uppercase tracking-wider bg-cream">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Blood Type</th>
                  <th className="px-6 py-4">Area</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-border text-sm text-brand">
                {verifiedDonors.map((donor) => (
                  <tr key={donor._id} className="hover:bg-cream transition-colors">
                    <td className="px-6 py-4 font-semibold">{donor.name}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-brand text-cream">
                        {donor.bloodType}
                      </span>
                    </td>
                    <td className="px-6 py-4">{donor.area}</td>
                    <td className="px-6 py-4 font-mono">{donor.phone}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand border border-brand/20">
                        <svg
                          className="w-3.5 h-3.5 text-brand"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Verified
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Alert Log Section */}
      <div className="mt-12 mb-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-brand">
              Alert Log ({alerts.length})
            </h2>
            <p className="text-sm text-brand/75 mt-1">
              Recent simulated emergency alerts dispatched to verified compatible donors (newest first, last 20).
            </p>
          </div>
        </div>

        {alerts.length === 0 ? (
          <div className="rounded-3xl border border-cream-border bg-cream-soft p-8 text-center text-brand/70 shadow-sm">
            No alerts sent yet.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-cream-border bg-cream-soft shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-cream-border text-xs font-semibold text-brand/70 uppercase tracking-wider bg-cream">
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4">Donor First Name</th>
                  <th className="px-6 py-4">Blood Type</th>
                  <th className="px-6 py-4">Hospital</th>
                  <th className="px-6 py-4">Urgency</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-border text-sm text-brand">
                {alerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-cream transition-colors">
                    <td className="px-6 py-4 text-xs font-medium text-brand/80">
                      {new Date(alert.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 font-semibold">{alert.donorFirstName}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-brand text-cream">
                        {alert.donorBloodType}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">{alert.hospital}</td>
                    <td className="px-6 py-4 capitalize font-semibold text-brand/90">{alert.urgency}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand border border-brand/20">
                        Simulated
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface ReportActionsProps {
  reportId: string;
  currentStatus: string;
  currentVolunteer: string | null;
}

export default function ReportActions({ reportId, currentStatus, currentVolunteer }: ReportActionsProps) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [volunteer, setVolunteer] = useState(currentVolunteer || "");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/reports/${reportId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          assignedVolunteer: volunteer || null,
        }),
      });

      if (res.ok) {
        router.refresh();
      } else {
        setError("Failed to update report.");
      }
    } catch {
      setError("Failed to update report.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/reports/${reportId}`, { method: "DELETE" });
      if (res.ok) {
        router.push("/admin");
      } else {
        setError("Failed to delete report.");
        setShowDeleteModal(false);
      }
    } catch {
      setError("Failed to delete report.");
      setShowDeleteModal(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
        <div className="space-y-4">
          {error && (
            <p className="text-red-600 text-sm bg-red-50 p-2 rounded">{error}</p>
          )}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
            >
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
          <div>
            <label htmlFor="volunteer" className="block text-sm font-medium text-gray-700 mb-1">
              Assign Volunteer
            </label>
            <input
              id="volunteer"
              type="text"
              value={volunteer}
              onChange={(e) => setVolunteer(e.target.value)}
              placeholder="Volunteer name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-orange-600 text-white font-semibold py-2 rounded-lg hover:bg-orange-700 transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            disabled={deleting}
            className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700 transition disabled:opacity-50"
          >
            Delete Report
          </button>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 z-[10000]"
            onClick={() => !deleting && setShowDeleteModal(false)}
          />
          <div className="relative z-[10001] bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Report</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this report? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

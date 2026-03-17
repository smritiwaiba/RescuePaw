"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import PhotoUpload from "@/components/PhotoUpload";

const LocationPicker = dynamic(() => import("@/components/LocationPicker"), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />,
});

const URGENCY_OPTIONS = [
  { value: "EMERGENCY", label: "Emergency - Needs immediate help", color: "border-red-500 bg-red-50" },
  { value: "NEEDS_HELP_SOON", label: "Needs help soon", color: "border-orange-500 bg-orange-50" },
  { value: "CHECK_NEEDED", label: "Check needed", color: "border-yellow-500 bg-yellow-50" },
];

const REPORT_TYPES = [
  { value: "INJURY", label: "Injury" },
  { value: "SKIN_DISEASE", label: "Skin Disease" },
  { value: "ACCIDENT", label: "Accident" },
  { value: "MALNUTRITION", label: "Malnutrition" },
  { value: "OTHER", label: "Other" },
];

export default function ReportPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [urgency, setUrgency] = useState("");
  const [reportType, setReportType] = useState("");
  const [description, setDescription] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [modalMessage, setModalMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!latitude || !longitude) {
      setModalMessage("Please select a location on the map.");
      return;
    }
    if (!urgency) {
      setModalMessage("Please select an urgency level.");
      return;
    }
    if (!reportType) {
      setModalMessage("Please select a report type.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          photos,
          latitude,
          longitude,
          urgency,
          reportType,
          description,
          contactName: contactName || undefined,
          contactPhone: contactPhone || undefined,
          contactEmail: contactEmail || undefined,
        }),
      });

      if (res.ok) {
        router.push("/report/success");
      } else {
        setModalMessage("Failed to submit report. Please try again.");
      }
    } catch {
      setModalMessage("Failed to submit report. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Report an Injured Dog</h1>
        <p className="text-gray-600 mb-8">
          Fill out the details below to help us locate and rescue the animal.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <PhotoUpload photos={photos} onChange={setPhotos} />

          <LocationPicker
            latitude={latitude}
            longitude={longitude}
            onChange={(lat, lng) => {
              setLatitude(lat);
              setLongitude(lng);
            }}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Urgency *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {URGENCY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setUrgency(opt.value)}
                  className={`p-3 rounded-lg border-2 text-sm font-medium transition ${
                    urgency === opt.value
                      ? opt.color
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="reportType" className="block text-sm font-medium text-gray-700 mb-1">
              Report Type *
            </label>
            <select
              id="reportType"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              required
            >
              <option value="">Select type...</option>
              {REPORT_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              placeholder="Describe the dog's condition and surroundings..."
              required
            />
          </div>

          <fieldset className="border border-gray-200 rounded-lg p-4">
            <legend className="text-sm font-medium text-gray-700 px-2">
              Contact Info (optional)
            </legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Your name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              />
              <input
                type="email"
                placeholder="Email address"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              />
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-orange-600 text-white font-semibold py-3 rounded-lg hover:bg-orange-700 transition disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      </div>

      {modalMessage && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 z-[10000]"
            onClick={() => setModalMessage(null)}
          />
          <div className="relative z-[10001] bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Attention</h3>
            <p className="text-sm text-gray-600 mb-6">{modalMessage}</p>
            <button
              onClick={() => setModalMessage(null)}
              className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

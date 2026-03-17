const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  IN_PROGRESS: "bg-blue-100 text-blue-800",
  RESOLVED: "bg-green-100 text-green-800",
};

const urgencyColors: Record<string, string> = {
  EMERGENCY: "bg-red-100 text-red-800",
  NEEDS_HELP_SOON: "bg-orange-100 text-orange-800",
  CHECK_NEEDED: "bg-yellow-100 text-yellow-800",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status] || "bg-gray-100 text-gray-800"}`}>
      {status.replace("_", " ")}
    </span>
  );
}

export function UrgencyBadge({ urgency }: { urgency: string }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${urgencyColors[urgency] || "bg-gray-100 text-gray-800"}`}>
      {urgency.replace(/_/g, " ")}
    </span>
  );
}

import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatusBadge, UrgencyBadge } from "@/components/StatusBadge";
import ReportActions from "./ReportActions";
import ReportMap from "./ReportMap";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ReportDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const report = await prisma.report.findUnique({ where: { id } });

  if (!report) notFound();

  const photos: string[] = JSON.parse(report.photos);

  return (
    <div>
      <Link
        href="/admin"
        className="text-sm text-gray-500 hover:text-gray-700 mb-4 inline-block"
      >
        &larr; Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {photos.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Photos</h2>
              <div className="grid grid-cols-3 gap-3">
                {photos.map((src, i) => (
                  <div key={i} className="relative aspect-square">
                    <Image
                      src={src}
                      alt={`Photo ${i + 1}`}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Location</h2>
            <ReportMap latitude={report.latitude} longitude={report.longitude} />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{report.description}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs text-gray-500 uppercase">Status</dt>
                <dd className="mt-1"><StatusBadge status={report.status} /></dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500 uppercase">Urgency</dt>
                <dd className="mt-1"><UrgencyBadge urgency={report.urgency} /></dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500 uppercase">Type</dt>
                <dd className="mt-1 text-sm text-gray-900">{report.reportType.replace(/_/g, " ")}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500 uppercase">Reported</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {new Date(report.createdAt).toLocaleString()}
                </dd>
              </div>
              {report.assignedVolunteer && (
                <div>
                  <dt className="text-xs text-gray-500 uppercase">Volunteer</dt>
                  <dd className="mt-1 text-sm text-gray-900">{report.assignedVolunteer}</dd>
                </div>
              )}
            </dl>
          </div>

          {(report.contactName || report.contactPhone || report.contactEmail) && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact</h2>
              <dl className="space-y-2 text-sm">
                {report.contactName && (
                  <div>
                    <dt className="text-xs text-gray-500">Name</dt>
                    <dd className="text-gray-900">{report.contactName}</dd>
                  </div>
                )}
                {report.contactPhone && (
                  <div>
                    <dt className="text-xs text-gray-500">Phone</dt>
                    <dd className="text-gray-900">{report.contactPhone}</dd>
                  </div>
                )}
                {report.contactEmail && (
                  <div>
                    <dt className="text-xs text-gray-500">Email</dt>
                    <dd className="text-gray-900">{report.contactEmail}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <ReportActions reportId={report.id} currentStatus={report.status} currentVolunteer={report.assignedVolunteer} />
        </div>
      </div>
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { photos, latitude, longitude, urgency, reportType, description, contactName, contactPhone, contactEmail } = body;

    if (!latitude || !longitude || !urgency || !reportType || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const report = await prisma.report.create({
      data: {
        photos: JSON.stringify(photos || []),
        latitude,
        longitude,
        urgency,
        reportType,
        description,
        contactName: contactName || null,
        contactPhone: contactPhone || null,
        contactEmail: contactEmail || null,
      },
    });

    return NextResponse.json(report, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create report" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const urgency = searchParams.get("urgency");

  const where: Record<string, string> = {};
  if (status) where.status = status;
  if (urgency) where.urgency = urgency;

  const reports = await prisma.report.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(reports);
}

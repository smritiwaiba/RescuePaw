import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { unlink } from "fs/promises";
import path from "path";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const report = await prisma.report.findUnique({ where: { id } });

  if (!report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  return NextResponse.json(report);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const { status, assignedVolunteer } = body;

  const data: Record<string, string> = {};
  if (status) data.status = status;
  if (assignedVolunteer !== undefined) data.assignedVolunteer = assignedVolunteer;

  const report = await prisma.report.update({
    where: { id },
    data,
  });

  return NextResponse.json(report);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const report = await prisma.report.findUnique({ where: { id } });

  if (!report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  // Delete photo files from disk
  const photos: string[] = JSON.parse(report.photos);
  for (const photoPath of photos) {
    const filePath = path.join(process.cwd(), "public", photoPath);
    try {
      await unlink(filePath);
    } catch {
      // File may already be missing — continue cleanup
    }
  }

  await prisma.report.delete({ where: { id } });

  return NextResponse.json({ success: true });
}

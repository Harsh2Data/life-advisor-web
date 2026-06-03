import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Application } from "@/models/Application";
import { getAdminFromRequest } from "@/lib/auth";
import { sendMeetingInvite } from "@/lib/email";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const isAdmin = await getAdminFromRequest();
  if (!isAdmin) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  await connectDB();
  const updated = await Application.findByIdAndUpdate(id, body, { new: true });
  if (!updated) return NextResponse.json({ message: "Not found" }, { status: 404 });

  if (body.meetingLink && body.scheduledAt && updated.email) {
    sendMeetingInvite({
      fullName: updated.fullName,
      email: updated.email,
      scheduledAt: body.scheduledAt,
      meetingLink: body.meetingLink,
    }).catch((e) => console.error("⚠️ Meeting invite failed:", (e as Error).message));
  }

  return NextResponse.json(updated);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const isAdmin = await getAdminFromRequest();
  if (!isAdmin) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await connectDB();
  await Application.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}

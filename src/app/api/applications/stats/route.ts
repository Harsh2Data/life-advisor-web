import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Application } from "@/models/Application";
import { getAdminFromRequest } from "@/lib/auth";

export async function GET() {
  const isAdmin = await getAdminFromRequest();
  if (!isAdmin) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  await connectDB();

  const [total, statusCounts, recentToday] = await Promise.all([
    Application.countDocuments(),
    Application.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Application.countDocuments({
      createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
    }),
  ]);

  const stats: Record<string, number> = { total, today: recentToday };
  for (const s of statusCounts) {
    stats[s._id.toLowerCase()] = s.count;
  }

  return NextResponse.json(stats);
}

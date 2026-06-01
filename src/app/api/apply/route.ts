import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Application } from "@/models/Application";
import { OTP } from "@/models/OTP";
import { sendConfirmationEmail, sendAdminNotification } from "@/lib/email";

const OTP_ENABLED = process.env.NEXT_PUBLIC_OTP_ENABLED === "true";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, mobile, email, address, qualification, reason, otp, testScore } = body;

    if (!fullName || !mobile || !address || !qualification || !reason) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    if (OTP_ENABLED && !otp) {
      return NextResponse.json({ message: "OTP is required" }, { status: 400 });
    }

    // Connect to MongoDB
    try {
      await connectDB();
    } catch (dbErr) {
      console.error("❌ MongoDB connection failed:", dbErr);
      return NextResponse.json(
        { message: "Database connection failed. Check your MONGODB_URI and IP whitelist in Atlas." },
        { status: 500 }
      );
    }

    if (OTP_ENABLED) {
      const otpRecord = await OTP.findOne({
        mobile,
        verified: false,
        expiresAt: { $gt: new Date() },
      });

      if (!otpRecord || otpRecord.code !== otp) {
        return NextResponse.json({ message: "Invalid or expired OTP" }, { status: 400 });
      }

      await OTP.deleteOne({ _id: otpRecord._id });
    }

    const existing = await Application.findOne({ mobile });
    if (existing) {
      return NextResponse.json(
        { message: "An application with this mobile number already exists" },
        { status: 409 }
      );
    }

    const application = await Application.create({
      fullName,
      mobile,
      email: email || undefined,
      address,
      qualification,
      reason,
      testScore: testScore || 0,
    });

    // Emails are fire-and-forget — never block the response
    sendConfirmationEmail({ fullName, mobile, email, address, qualification, reason }).catch(
      (e) => console.error("⚠️ Confirmation email failed:", (e as Error).message)
    );
    sendAdminNotification({ fullName, mobile, email, address, qualification, reason }).catch(
      (e) => console.error("⚠️ Admin notification failed:", (e as Error).message)
    );

    return NextResponse.json({ success: true, id: application._id }, { status: 201 });
  } catch (error) {
    console.error("❌ Apply route error:", error);
    return NextResponse.json(
      { message: (error as Error).message || "Server error" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { OTP } from "@/models/OTP";
import { generateOTP, sendOTP } from "@/lib/sms";

export async function POST(req: NextRequest) {
  try {
    const { mobile } = await req.json();
    if (!mobile) {
      return NextResponse.json({ message: "Mobile number required" }, { status: 400 });
    }

    await connectDB();

    const code = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await OTP.deleteMany({ mobile });
    await OTP.create({ mobile, code, expiresAt });

    const sent = await sendOTP(mobile, code);
    if (!sent) {
      return NextResponse.json({ message: "Failed to send OTP" }, { status: 500 });
    }

    const isDev = !process.env.TWILIO_ACCOUNT_SID;

    return NextResponse.json({
      success: true,
      ...(isDev ? { devOtp: code } : {}),
    });
  } catch (error) {
    console.error("OTP error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

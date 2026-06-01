import mongoose, { Schema, Document } from "mongoose";

export interface IOTP extends Document {
  mobile: string;
  code: string;
  expiresAt: Date;
  verified: boolean;
}

const OTPSchema = new Schema<IOTP>({
  mobile: { type: String, required: true },
  code: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  verified: { type: Boolean, default: false },
});

OTPSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const OTP =
  mongoose.models.OTP || mongoose.model<IOTP>("OTP", OTPSchema);

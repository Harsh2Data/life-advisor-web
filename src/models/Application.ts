import mongoose, { Schema, Document } from "mongoose";

export type LeadStatus = "New" | "Contacted" | "Interested" | "Scheduled" | "Joined";

export interface IApplication extends Document {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  qualification: string;
  reason: string;
  testScore: number;
  status: LeadStatus;
  notes?: string;
  scheduledAt?: Date;
  meetingLink?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    address: { type: String, required: true, trim: true },
    qualification: { type: String, required: true },
    reason: { type: String, required: true },
    testScore: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["New", "Contacted", "Interested", "Scheduled", "Joined"],
      default: "New",
    },
    notes: { type: String },
    scheduledAt: { type: Date },
    meetingLink: { type: String },
  },
  { timestamps: true }
);

export const Application =
  mongoose.models.Application ||
  mongoose.model<IApplication>("Application", ApplicationSchema);

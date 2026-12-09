import mongoose, { Schema, type Model } from "mongoose";

export const REQUEST_BLOOD_TYPES = [
  "O-",
  "O+",
  "A-",
  "A+",
  "B-",
  "B+",
  "AB-",
  "AB+",
] as const;

export const REQUEST_AREAS = ["Kathmandu", "Lalitpur", "Bhaktapur"] as const;
export const REQUEST_URGENCIES = ["normal", "urgent", "critical"] as const;
export const REQUEST_STATUSES = ["open", "matched", "fulfilled"] as const;

export interface IBloodRequest {
  bloodType: (typeof REQUEST_BLOOD_TYPES)[number];
  hospital: string;
  area: (typeof REQUEST_AREAS)[number];
  urgency: (typeof REQUEST_URGENCIES)[number];
  contactPhone: string;
  status: (typeof REQUEST_STATUSES)[number];
  // Marks fake demo/seed records clearly apart from real emergency requests
  isSample: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BloodRequestSchema = new Schema<IBloodRequest>(
  {
    bloodType: {
      type: String,
      required: true,
      enum: REQUEST_BLOOD_TYPES,
    },
    hospital: {
      type: String,
      required: true,
      trim: true,
    },
    area: {
      type: String,
      required: true,
      enum: REQUEST_AREAS,
    },
    urgency: {
      type: String,
      required: true,
      enum: REQUEST_URGENCIES,
      default: "urgent",
    },
    contactPhone: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: REQUEST_STATUSES,
      default: "open",
    },
    isSample: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

BloodRequestSchema.index({ createdAt: -1 });

const BloodRequest: Model<IBloodRequest> =
  mongoose.models.BloodRequest ||
  mongoose.model<IBloodRequest>("BloodRequest", BloodRequestSchema);

export default BloodRequest;

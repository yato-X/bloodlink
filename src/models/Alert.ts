import mongoose, { Schema, type Model, type Types } from "mongoose";

export const ALERT_BLOOD_TYPES = [
  "O-",
  "O+",
  "A-",
  "A+",
  "B-",
  "B+",
  "AB-",
  "AB+",
] as const;

export const ALERT_AREAS = ["Kathmandu", "Lalitpur", "Bhaktapur"] as const;
export const ALERT_CHANNELS = ["sms", "email"] as const;
export const ALERT_STATUSES = ["simulated"] as const;

export interface IAlert {
  requestId: Types.ObjectId;
  donorId: Types.ObjectId;
  donorName: string;
  donorBloodType: (typeof ALERT_BLOOD_TYPES)[number];
  area: (typeof ALERT_AREAS)[number];
  channel: (typeof ALERT_CHANNELS)[number];
  message: string;
  // Always "simulated" — no real SMS or email messages are sent
  status: (typeof ALERT_STATUSES)[number];
  isSample: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AlertSchema = new Schema<IAlert>(
  {
    requestId: {
      type: Schema.Types.ObjectId,
      ref: "BloodRequest",
      required: true,
    },
    donorId: {
      type: Schema.Types.ObjectId,
      ref: "Donor",
      required: true,
    },
    donorName: {
      type: String,
      required: true,
      trim: true,
    },
    donorBloodType: {
      type: String,
      required: true,
      enum: ALERT_BLOOD_TYPES,
    },
    area: {
      type: String,
      required: true,
      enum: ALERT_AREAS,
    },
    channel: {
      type: String,
      required: true,
      enum: ALERT_CHANNELS,
      default: "sms",
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: ALERT_STATUSES,
      default: "simulated",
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

AlertSchema.index({ createdAt: -1 });

const Alert: Model<IAlert> =
  mongoose.models.Alert || mongoose.model<IAlert>("Alert", AlertSchema);

export default Alert;

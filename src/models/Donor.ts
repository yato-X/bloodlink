import mongoose, { Schema, type Model } from "mongoose";

export const DONOR_BLOOD_TYPES = [
  "O-",
  "O+",
  "A-",
  "A+",
  "B-",
  "B+",
  "AB-",
  "AB+",
] as const;

export const DONOR_AREAS = ["Kathmandu", "Lalitpur", "Bhaktapur"] as const;
export const DONOR_STATUSES = ["pending", "verified"] as const;

export interface IDonor {
  name: string;
  bloodType: (typeof DONOR_BLOOD_TYPES)[number];
  area: (typeof DONOR_AREAS)[number];
  phone: string;
  consent: boolean;
  status: (typeof DONOR_STATUSES)[number];
  // Marks fake demo/seed records clearly apart from real donor entries
  isSample: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DonorSchema = new Schema<IDonor>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    bloodType: {
      type: String,
      required: true,
      enum: DONOR_BLOOD_TYPES,
    },
    area: {
      type: String,
      required: true,
      enum: DONOR_AREAS,
    },
    // Private: never expose donor phone publicly; only show to admin or after a match
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    consent: {
      type: Boolean,
      required: true,
      default: false,
    },
    status: {
      type: String,
      required: true,
      enum: DONOR_STATUSES,
      default: "pending",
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

// Index for matching verified compatible donors in the same area
DonorSchema.index({ area: 1, status: 1, bloodType: 1 });

const Donor: Model<IDonor> =
  mongoose.models.Donor || mongoose.model<IDonor>("Donor", DonorSchema);

export default Donor;

import {
  AREAS,
  BLOOD_TYPES,
  type Area,
  type BloodType,
} from "./blood-compatibility";
import { normalizeNepalPhone } from "./donor-validation";

export const URGENCIES = ["normal", "urgent", "critical"] as const;
export type Urgency = (typeof URGENCIES)[number];

export type RequestField =
  | "bloodType"
  | "hospital"
  | "area"
  | "urgency"
  | "contactPhone";

export type RequestErrorKey =
  | "bloodTypeRequired"
  | "bloodTypeInvalid"
  | "hospitalRequired"
  | "hospitalTooShort"
  | "areaRequired"
  | "areaInvalid"
  | "urgencyRequired"
  | "urgencyInvalid"
  | "phoneRequired"
  | "phoneInvalid";

export type RequestValidationErrors = Partial<Record<RequestField, RequestErrorKey>>;

export interface ValidatedRequestInput {
  bloodType: BloodType;
  hospital: string;
  area: Area;
  urgency: Urgency;
  contactPhone: string;
}

/**
 * Validates all blood request fields and returns normalized data or field error keys.
 */
export function validateRequestInput(input: {
  bloodType?: unknown;
  hospital?: unknown;
  area?: unknown;
  urgency?: unknown;
  contactPhone?: unknown;
}):
  | { ok: true; data: ValidatedRequestInput }
  | { ok: false; errors: RequestValidationErrors } {
  const errors: RequestValidationErrors = {};

  const bloodType =
    typeof input.bloodType === "string" ? input.bloodType.trim() : "";
  if (!bloodType) {
    errors.bloodType = "bloodTypeRequired";
  } else if (!BLOOD_TYPES.includes(bloodType as BloodType)) {
    errors.bloodType = "bloodTypeInvalid";
  }

  const hospital =
    typeof input.hospital === "string" ? input.hospital.trim() : "";
  if (!hospital) {
    errors.hospital = "hospitalRequired";
  } else if (hospital.length < 3) {
    errors.hospital = "hospitalTooShort";
  }

  const area = typeof input.area === "string" ? input.area.trim() : "";
  if (!area) {
    errors.area = "areaRequired";
  } else if (!AREAS.includes(area as Area)) {
    errors.area = "areaInvalid";
  }

  const urgency = typeof input.urgency === "string" ? input.urgency.trim() : "";
  if (!urgency) {
    errors.urgency = "urgencyRequired";
  } else if (!URGENCIES.includes(urgency as Urgency)) {
    errors.urgency = "urgencyInvalid";
  }

  const rawPhone =
    typeof input.contactPhone === "string" ? input.contactPhone.trim() : "";
  const normalizedPhone = normalizeNepalPhone(rawPhone);
  if (!rawPhone) {
    errors.contactPhone = "phoneRequired";
  } else if (!/^(?:9[6-8]\d{8}|01\d{7})$/.test(normalizedPhone)) {
    errors.contactPhone = "phoneInvalid";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      bloodType: bloodType as BloodType,
      hospital,
      area: area as Area,
      urgency: urgency as Urgency,
      contactPhone: normalizedPhone,
    },
  };
}

import {
  AREAS,
  BLOOD_TYPES,
  type Area,
  type BloodType,
} from "./blood-compatibility";

export type DonorField =
  | "name"
  | "bloodType"
  | "area"
  | "phone"
  | "consent";

export type DonorErrorKey =
  | "nameRequired"
  | "nameTooShort"
  | "nameTooLong"
  | "bloodTypeRequired"
  | "bloodTypeInvalid"
  | "areaRequired"
  | "areaInvalid"
  | "phoneRequired"
  | "phoneInvalid"
  | "duplicatePhone"
  | "consentRequired";

export type DonorValidationErrors = Partial<Record<DonorField, DonorErrorKey>>;

export interface ValidatedDonorInput {
  name: string;
  bloodType: BloodType;
  area: Area;
  phone: string;
  consent: true;
}

const NEPALI_DIGIT_MAP: Record<string, string> = {
  "०": "0",
  "१": "1",
  "२": "2",
  "३": "3",
  "४": "4",
  "५": "5",
  "६": "6",
  "७": "7",
  "८": "8",
  "९": "9",
};

/**
 * Converts Devanagari digits to ASCII, strips spaces/dashes, and removes +977 prefix.
 */
export function normalizeNepalPhone(rawPhone: string): string {
  const asciiDigitsOnly = rawPhone
    .replace(/[०-९]/g, (digit) => NEPALI_DIGIT_MAP[digit] ?? digit)
    .replace(/[\s\-().+]/g, "");

  // Strip country code 977 when followed by a 10-digit mobile number or 9-digit landline
  if (asciiDigitsOnly.startsWith("977") && asciiDigitsOnly.length >= 12) {
    return asciiDigitsOnly.slice(3);
  }

  return asciiDigitsOnly;
}

/**
 * Validates all donor registration fields and returns normalized data or field error keys.
 */
export function validateDonorInput(input: {
  name?: unknown;
  bloodType?: unknown;
  area?: unknown;
  phone?: unknown;
  consent?: unknown;
}):
  | { ok: true; data: ValidatedDonorInput }
  | { ok: false; errors: DonorValidationErrors } {
  const errors: DonorValidationErrors = {};

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (!name) {
    errors.name = "nameRequired";
  } else if (name.length < 2) {
    errors.name = "nameTooShort";
  } else if (name.length > 100) {
    errors.name = "nameTooLong";
  }

  const bloodType =
    typeof input.bloodType === "string" ? input.bloodType.trim() : "";
  if (!bloodType) {
    errors.bloodType = "bloodTypeRequired";
  } else if (!BLOOD_TYPES.includes(bloodType as BloodType)) {
    errors.bloodType = "bloodTypeInvalid";
  }

  const area = typeof input.area === "string" ? input.area.trim() : "";
  if (!area) {
    errors.area = "areaRequired";
  } else if (!AREAS.includes(area as Area)) {
    errors.area = "areaInvalid";
  }

  const rawPhone = typeof input.phone === "string" ? input.phone.trim() : "";
  const normalizedPhone = normalizeNepalPhone(rawPhone);
  if (!rawPhone) {
    errors.phone = "phoneRequired";
  } else if (!/^(?:9[6-8]\d{8}|01\d{7})$/.test(normalizedPhone)) {
    errors.phone = "phoneInvalid";
  }

  const consent = input.consent === true;
  if (!consent) {
    errors.consent = "consentRequired";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      bloodType: bloodType as BloodType,
      area: area as Area,
      phone: normalizedPhone,
      consent: true,
    },
  };
}

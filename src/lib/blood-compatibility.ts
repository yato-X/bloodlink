// Supported blood types and service areas in Kathmandu Valley
export const BLOOD_TYPES = [
  "O-",
  "O+",
  "A-",
  "A+",
  "B-",
  "B+",
  "AB-",
  "AB+",
] as const;

export type BloodType = (typeof BLOOD_TYPES)[number];

export const AREAS = ["Kathmandu", "Lalitpur", "Bhaktapur"] as const;

export type Area = (typeof AREAS)[number];

// Exact recipient-to-compatible-donor mapping from PROJECT_BRIEF.md
export const BLOOD_COMPATIBILITY: Record<BloodType, readonly BloodType[]> = {
  "O-": ["O-"],
  "O+": ["O+", "O-"],
  "A-": ["A-", "O-"],
  "A+": ["A+", "A-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "AB-": ["AB-", "A-", "B-", "O-"],
  "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
};

/**
 * Returns the list of donor blood types that a recipient can safely receive from.
 */
export function getCompatibleDonorTypes(
  recipientBloodType: BloodType
): readonly BloodType[] {
  return BLOOD_COMPATIBILITY[recipientBloodType];
}

/**
 * Checks whether a donor with donorBloodType can donate to a recipient with recipientBloodType.
 */
export function isDonorCompatible(
  recipientBloodType: BloodType,
  donorBloodType: BloodType
): boolean {
  return BLOOD_COMPATIBILITY[recipientBloodType].includes(donorBloodType);
}

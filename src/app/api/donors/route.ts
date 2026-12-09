import { NextResponse } from "next/server";
import { getTranslations } from "next-intl/server";
import { connectDB } from "@/lib/db";
import {
  validateDonorInput,
  type DonorErrorKey,
  type DonorField,
} from "@/lib/donor-validation";
import Donor from "@/models/Donor";

export async function POST(request: Request) {
  const t = await getTranslations("donate.errors");

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, message: t("summary"), errors: {} },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: t("summary"), errors: {} },
      { status: 400 }
    );
  }

  const validation = validateDonorInput({
    name: body.name,
    bloodType: body.bloodType,
    area: body.area,
    phone: body.phone,
    consent: body.consent,
  });

  if (!validation.ok) {
    const translatedErrors: Partial<Record<DonorField, string>> = {};
    for (const [field, key] of Object.entries(validation.errors) as [
      DonorField,
      DonorErrorKey,
    ][]) {
      translatedErrors[field] = t(key);
    }

    return NextResponse.json(
      {
        ok: false,
        message: t("summary"),
        errors: validation.errors,
        errorMessages: translatedErrors,
      },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    // Prevent duplicate donor registrations using the normalized phone number
    const existingDonor = await Donor.findOne({
      phone: validation.data.phone,
    })
      .select("_id")
      .lean();

    if (existingDonor) {
      return NextResponse.json(
        {
          ok: false,
          message: t("duplicatePhone"),
          errors: { phone: "duplicatePhone" satisfies DonorErrorKey },
          errorMessages: { phone: t("duplicatePhone") },
        },
        { status: 409 }
      );
    }

    // Always force new registrations to "pending" until an admin verifies them
    const donor = await Donor.create({
      name: validation.data.name,
      bloodType: validation.data.bloodType,
      area: validation.data.area,
      phone: validation.data.phone,
      consent: true,
      status: "pending",
      isSample: false,
    });

    // Never return the phone number in public responses
    return NextResponse.json(
      {
        ok: true,
        donor: {
          id: donor._id.toString(),
          name: donor.name,
          bloodType: donor.bloodType,
          area: donor.area,
          status: donor.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "POST /api/donors failed:",
      error instanceof Error ? error.message : error
    );
    return NextResponse.json(
      { ok: false, message: t("serverError") },
      { status: 500 }
    );
  }
}

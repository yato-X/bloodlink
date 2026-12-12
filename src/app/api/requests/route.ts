import { NextResponse } from "next/server";
import { getTranslations } from "next-intl/server";
import { connectDB } from "@/lib/db";
import { getCompatibleDonorTypes } from "@/lib/blood-compatibility";
import {
  validateRequestInput,
  type RequestErrorKey,
  type RequestField,
} from "@/lib/request-validation";
import BloodRequest from "@/models/BloodRequest";
import Donor from "@/models/Donor";

export async function POST(request: Request) {
  const t = await getTranslations("request.errors");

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

  const validation = validateRequestInput({
    bloodType: body.bloodType,
    hospital: body.hospital,
    area: body.area,
    urgency: body.urgency,
    contactPhone: body.contactPhone,
  });

  if (!validation.ok) {
    const translatedErrors: Partial<Record<RequestField, string>> = {};
    for (const [field, key] of Object.entries(validation.errors) as [
      RequestField,
      RequestErrorKey,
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

    // Save the blood request
    const bloodRequest = await BloodRequest.create({
      ...validation.data,
      status: "open",
      isSample: false,
    });

    // Find matching donors: status "verified", same area, and compatible blood type
    const compatibleTypes = getCompatibleDonorTypes(validation.data.bloodType);

    const matchingDonors = await Donor.find({
      status: "verified",
      area: validation.data.area,
      bloodType: { $in: compatibleTypes },
    })
      .select("name bloodType area")
      .lean();

    // Never return full names or phone numbers publicly
    // PROJECT_BRIEF S5: "return first name, blood type, and area only"
    const sanitizedDonors = matchingDonors.map((donor) => {
      const firstName = donor.name.split(" ")[0];
      return {
        id: donor._id.toString(),
        firstName,
        bloodType: donor.bloodType,
        area: donor.area,
      };
    });

    return NextResponse.json(
      {
        ok: true,
        request: {
          id: bloodRequest._id.toString(),
          bloodType: bloodRequest.bloodType,
          hospital: bloodRequest.hospital,
          area: bloodRequest.area,
          urgency: bloodRequest.urgency,
        },
        donors: sanitizedDonors,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "POST /api/requests failed:",
      error instanceof Error ? error.message : error
    );
    return NextResponse.json(
      { ok: false, message: t("serverError") },
      { status: 500 }
    );
  }
}

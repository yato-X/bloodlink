import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { connectDB } from "@/lib/db";
import Donor from "@/models/Donor";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    await connectDB();

    const donor = await Donor.findByIdAndUpdate(
      id,
      { status: "verified" },
      { new: true }
    );

    if (!donor) {
      return NextResponse.json({ ok: false, message: "Donor not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, donor });
  } catch (error) {
    console.error("PATCH /api/admin/donors/[id] error:", error);
    return NextResponse.json({ ok: false, message: "Server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    await connectDB();

    // Only delete donors whose status is "pending"
    const donor = await Donor.findOne({ _id: id, status: "pending" });

    if (!donor) {
      return NextResponse.json(
        { ok: false, message: "Pending donor not found or already verified" },
        { status: 404 }
      );
    }

    await Donor.findByIdAndDelete(id);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/donors/[id] error:", error);
    return NextResponse.json({ ok: false, message: "Server error" }, { status: 500 });
  }
}

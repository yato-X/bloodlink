import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { connectDB } from "@/lib/db";
import Donor from "@/models/Donor";
import BloodRequest from "@/models/BloodRequest";
import Alert from "@/models/Alert";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  await connectDB();

  const [pendingDonorsRaw, verifiedDonorsRaw, totalRequests, totalAlerts, verifiedCount, alertsRaw] =
    await Promise.all([
      Donor.find({ status: "pending" }).sort({ createdAt: -1 }).lean(),
      Donor.find({ status: "verified" }).sort({ createdAt: -1 }).lean(),
      BloodRequest.countDocuments(),
      Alert.countDocuments(),
      Donor.countDocuments({ status: "verified" }),
      Alert.find({})
        .sort({ createdAt: -1 })
        .limit(20)
        .populate("requestId", "hospital urgency")
        .populate("donorId", "phone")
        .lean(),
    ]);

  const pendingDonors = pendingDonorsRaw.map((d) => ({
    ...d,
    _id: d._id.toString(),
  }));

  const verifiedDonors = verifiedDonorsRaw.map((d) => ({
    ...d,
    _id: d._id.toString(),
  }));

  const alerts = alertsRaw.map((a: any) => {
    const firstName = a.donorName ? a.donorName.split(" ")[0] : "Donor";
    const req = a.requestId as any;
    return {
      id: a._id.toString(),
      createdAt: a.createdAt ? new Date(a.createdAt).toISOString() : new Date().toISOString(),
      donorFirstName: firstName,
      donorBloodType: a.donorBloodType,
      hospital: req?.hospital || "—",
      urgency: req?.urgency || "—",
      status: a.status || "simulated",
    };
  });

  return (
    <AdminDashboardClient
      pendingDonors={pendingDonors}
      verifiedDonors={verifiedDonors}
      totalRequests={totalRequests}
      totalAlerts={totalAlerts}
      verifiedCount={verifiedCount}
      alerts={alerts}
    />
  );
}

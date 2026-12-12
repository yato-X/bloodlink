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

  const [pendingDonorsRaw, verifiedDonorsRaw, totalRequests, totalAlerts, verifiedCount] =
    await Promise.all([
      Donor.find({ status: "pending" }).sort({ createdAt: -1 }).lean(),
      Donor.find({ status: "verified" }).sort({ createdAt: -1 }).lean(),
      BloodRequest.countDocuments(),
      Alert.countDocuments(),
      Donor.countDocuments({ status: "verified" }),
    ]);

  const pendingDonors = pendingDonorsRaw.map((d) => ({
    ...d,
    _id: d._id.toString(),
  }));

  const verifiedDonors = verifiedDonorsRaw.map((d) => ({
    ...d,
    _id: d._id.toString(),
  }));

  return (
    <AdminDashboardClient
      pendingDonors={pendingDonors}
      verifiedDonors={verifiedDonors}
      totalRequests={totalRequests}
      totalAlerts={totalAlerts}
      verifiedCount={verifiedCount}
    />
  );
}

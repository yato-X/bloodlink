/**
 * Fake sample seed script for BloodLink Nepal.
 * Run with: npm run seed
 *
 * All records created here are FAKE sample data for demo and testing only.
 * Real donor and hospital records will replace these later.
 */

import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db.ts";
import { getCompatibleDonorTypes } from "../src/lib/blood-compatibility.ts";
import Donor from "../src/models/Donor.ts";
import BloodRequest from "../src/models/BloodRequest.ts";
import Alert from "../src/models/Alert.ts";

// Load .env.local when present (Node 24 built-in)
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

// 25 FAKE sample donors across Kathmandu (10), Lalitpur (8), and Bhaktapur (7)
const SAMPLE_DONORS = [
  // Kathmandu (10 donors: 7 verified, 3 pending)
  { name: "Aarav Shrestha (Sample)", bloodType: "O+", area: "Kathmandu", phone: "9800000001", consent: true, status: "verified", isSample: true },
  { name: "Sita Maharjan (Sample)", bloodType: "O-", area: "Kathmandu", phone: "9800000002", consent: true, status: "verified", isSample: true },
  { name: "Bikash Tamang (Sample)", bloodType: "A+", area: "Kathmandu", phone: "9800000003", consent: true, status: "verified", isSample: true },
  { name: "Prakash Adhikari (Sample)", bloodType: "A-", area: "Kathmandu", phone: "9800000004", consent: true, status: "verified", isSample: true },
  { name: "Nisha Karki (Sample)", bloodType: "B+", area: "Kathmandu", phone: "9800000005", consent: true, status: "verified", isSample: true },
  { name: "Ramesh Gurung (Sample)", bloodType: "AB+", area: "Kathmandu", phone: "9800000006", consent: true, status: "verified", isSample: true },
  { name: "Kiran Thapa (Sample)", bloodType: "B-", area: "Kathmandu", phone: "9800000007", consent: true, status: "verified", isSample: true },
  { name: "Pooja Basnet (Sample)", bloodType: "AB-", area: "Kathmandu", phone: "9800000008", consent: true, status: "pending", isSample: true },
  { name: "Dipesh Lama (Sample)", bloodType: "O+", area: "Kathmandu", phone: "9800000009", consent: true, status: "pending", isSample: true },
  { name: "Anjali Rai (Sample)", bloodType: "A+", area: "Kathmandu", phone: "9800000010", consent: true, status: "pending", isSample: true },

  // Lalitpur (8 donors: 5 verified, 3 pending)
  { name: "Suman Shakya (Sample)", bloodType: "O+", area: "Lalitpur", phone: "9800000011", consent: true, status: "verified", isSample: true },
  { name: "Mina Tuladhar (Sample)", bloodType: "A+", area: "Lalitpur", phone: "9800000012", consent: true, status: "verified", isSample: true },
  { name: "Bibek Bajracharya (Sample)", bloodType: "B+", area: "Lalitpur", phone: "9800000013", consent: true, status: "verified", isSample: true },
  { name: "Ritu Joshi (Sample)", bloodType: "O-", area: "Lalitpur", phone: "9800000014", consent: true, status: "verified", isSample: true },
  { name: "Nabin Dangol (Sample)", bloodType: "AB-", area: "Lalitpur", phone: "9800000015", consent: true, status: "verified", isSample: true },
  { name: "Sunita Poudel (Sample)", bloodType: "A-", area: "Lalitpur", phone: "9800000016", consent: true, status: "pending", isSample: true },
  { name: "Rohan Amatya (Sample)", bloodType: "B-", area: "Lalitpur", phone: "9800000017", consent: true, status: "pending", isSample: true },
  { name: "Kamala Magar (Sample)", bloodType: "AB+", area: "Lalitpur", phone: "9800000018", consent: true, status: "pending", isSample: true },

  // Bhaktapur (7 donors: 5 verified, 2 pending)
  { name: "Sagar Prajapati (Sample)", bloodType: "O+", area: "Bhaktapur", phone: "9800000019", consent: true, status: "verified", isSample: true },
  { name: "Laxmi Suwal (Sample)", bloodType: "A+", area: "Bhaktapur", phone: "9800000020", consent: true, status: "verified", isSample: true },
  { name: "Deepak Koju (Sample)", bloodType: "B+", area: "Bhaktapur", phone: "9800000021", consent: true, status: "verified", isSample: true },
  { name: "Bina Duwal (Sample)", bloodType: "O-", area: "Bhaktapur", phone: "9800000022", consent: true, status: "verified", isSample: true },
  { name: "Hari Bhaila (Sample)", bloodType: "AB+", area: "Bhaktapur", phone: "9800000023", consent: true, status: "verified", isSample: true },
  { name: "Gita Hada (Sample)", bloodType: "A-", area: "Bhaktapur", phone: "9800000024", consent: true, status: "pending", isSample: true },
  { name: "Rajesh Sainju (Sample)", bloodType: "B-", area: "Bhaktapur", phone: "9800000025", consent: true, status: "pending", isSample: true },
] as const;

// 4 FAKE sample emergency blood requests
const SAMPLE_REQUESTS = [
  {
    bloodType: "A+",
    hospital: "Kathmandu Model Demo Hospital (Sample)",
    area: "Kathmandu",
    urgency: "urgent",
    contactPhone: "9800000101",
    status: "matched",
    isSample: true,
  },
  {
    bloodType: "O-",
    hospital: "Patan Community Demo Hospital (Sample)",
    area: "Lalitpur",
    urgency: "critical",
    contactPhone: "9800000102",
    status: "open",
    isSample: true,
  },
  {
    bloodType: "B+",
    hospital: "Bhaktapur Care Demo Hospital (Sample)",
    area: "Bhaktapur",
    urgency: "urgent",
    contactPhone: "9800000103",
    status: "open",
    isSample: true,
  },
  {
    bloodType: "AB-",
    hospital: "Valley Teaching Demo Hospital (Sample)",
    area: "Kathmandu",
    urgency: "normal",
    contactPhone: "9800000104",
    status: "open",
    isSample: true,
  },
] as const;

async function runSeed() {
  console.log("Connecting to MongoDB Atlas...");
  await connectDB();

  // Remove previous fake sample records so re-running npm run seed stays clean
  await Alert.deleteMany({ isSample: true });
  await BloodRequest.deleteMany({ isSample: true });
  await Donor.deleteMany({ isSample: true });

  const insertedDonors = await Donor.insertMany(SAMPLE_DONORS);
  const insertedRequests = await BloodRequest.insertMany(SAMPLE_REQUESTS);

  // Create simulated sample alerts for the first fake request (A+ in Kathmandu)
  const firstRequest = insertedRequests[0];
  const compatibleTypes = getCompatibleDonorTypes(firstRequest.bloodType);
  const matchedDonors = insertedDonors.filter(
    (donor) =>
      donor.area === firstRequest.area &&
      donor.status === "verified" &&
      compatibleTypes.includes(donor.bloodType)
  );

  const sampleAlerts = matchedDonors.map((donor) => ({
    requestId: firstRequest._id,
    donorId: donor._id,
    donorName: donor.name,
    donorBloodType: donor.bloodType,
    area: donor.area,
    channel: "sms" as const,
    message: `[FAKE SAMPLE ALERT] ${firstRequest.bloodType} blood needed at ${firstRequest.hospital} (${firstRequest.area}).`,
    status: "simulated" as const,
    isSample: true,
  }));

  const insertedAlerts = await Alert.insertMany(sampleAlerts);

  console.log("Fake sample data seeded successfully (for demo/testing only):");
  console.log(`- Donors inserted: ${insertedDonors.length} (fake sample records)`);
  console.log(`- Blood requests inserted: ${insertedRequests.length} (fake sample records)`);
  console.log(`- Simulated alerts inserted: ${insertedAlerts.length} (fake sample records)`);
}

runSeed()
  .catch((error) => {
    console.error("Seed failed:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

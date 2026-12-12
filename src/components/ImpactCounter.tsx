import { connectDB } from "@/lib/db";
import Donor from "@/models/Donor";
import { getTranslations } from "next-intl/server";

export async function ImpactCounter() {
  const t = await getTranslations("impactCounter");
  let verifiedCount = 0;

  try {
    await connectDB();
    verifiedCount = await Donor.countDocuments({ status: "verified" });
  } catch {
    // If the database is unreachable, hide the card instead of showing an error
    return null;
  }

  const goal = 500;
  const progressPercent = Math.min(100, Math.round((verifiedCount / goal) * 100));

  return (
    <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand/75 uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-brand sm:text-3xl">
            {t("title")}
          </h2>
        </div>
        <span className="text-xl font-bold text-brand">
          {verifiedCount} / {goal}
        </span>
      </div>

      <p className="mt-2 text-sm text-brand/80">
        {t("goalText")}
      </p>

      <div className="mt-5 w-full bg-cream-border rounded-full h-4 overflow-hidden p-0.5">
        <div
          className="bg-brand h-full rounded-full transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
          role="progressbar"
          aria-valuenow={verifiedCount}
          aria-valuemin={0}
          aria-valuemax={goal}
        />
      </div>
    </div>
  );
}

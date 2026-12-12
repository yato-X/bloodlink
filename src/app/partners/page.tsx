import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ImpactCounter } from "@/components/ImpactCounter";

export default async function PartnersPage() {
  const t = await getTranslations("partners");

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand/80 transition-colors hover:text-brand"
      >
        <span aria-hidden="true">&larr;</span>
        {t("backHome")}
      </Link>

      <div className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
          {t("pageTitle")}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-brand/85 sm:text-lg">
          {t("pageSubtitle")}
        </p>
      </div>

      <div className="mt-8">
        <ImpactCounter />
      </div>

      <div className="mt-10 space-y-6">
        {/* Partner Hospital Card */}
        <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-brand sm:text-2xl">
              {t("hospitalTitle")}
            </h2>
            <span className="rounded-full border border-cream-border bg-cream px-3 py-1 text-xs font-semibold text-brand/80">
              Healthcare Institution
            </span>
          </div>
          <p className="mt-4 text-base leading-relaxed text-brand/85">
            {t("hospitalRole")}
          </p>
        </div>

        {/* University Donor Group Card */}
        <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-brand sm:text-2xl">
              {t("universityTitle")}
            </h2>
            <span className="rounded-full border border-cream-border bg-cream px-3 py-1 text-xs font-semibold text-brand/80">
              Campus Organization
            </span>
          </div>
          <p className="mt-4 text-base leading-relaxed text-brand/85">
            {t("universityRole")}
          </p>
        </div>

        <p className="rounded-2xl border border-cream-border bg-cream px-4 py-3 text-sm text-brand/75 text-center">
          {t("placeholderNote")}
        </p>
      </div>
    </div>
  );
}

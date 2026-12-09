import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { DonorRegistrationForm } from "@/components/DonorRegistrationForm";

export default async function DonatePage() {
  const t = await getTranslations("donate");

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
        <DonorRegistrationForm />
      </div>
    </div>
  );
}

import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ImpactCounter } from "@/components/ImpactCounter";

export default async function HomePage() {
  const t = await getTranslations();

  const steps = [
    {
      number: "1",
      title: t("howItWorks.steps.one.title"),
      description: t("howItWorks.steps.one.description"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="m16 11 2 2 4-4" />
        </svg>
      ),
    },
    {
      number: "2",
      title: t("howItWorks.steps.two.title"),
      description: t("howItWorks.steps.two.description"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          <path d="M12 10v4" />
          <path d="M10 12h4" />
        </svg>
      ),
    },
    {
      number: "3",
      title: t("howItWorks.steps.three.title"),
      description: t("howItWorks.steps.three.description"),
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      ),
    },
  ];

  const impactCards = [
    {
      value: t("impact.donorsValue"),
      label: t("impact.donorsLabel"),
      sub: t("impact.donorsSub"),
    },
    {
      value: t("impact.areasValue"),
      label: t("impact.areasLabel"),
      sub: t("impact.areasSub"),
    },
    {
      value: t("impact.bloodTypesValue"),
      label: t("impact.bloodTypesLabel"),
      sub: t("impact.bloodTypesSub"),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Hero / Mission */}
      <section className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream-border bg-cream px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand sm:text-sm">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-brand"
            />
            {t("hero.badge")}
          </span>

          <h1 className="mt-5 text-3xl font-bold leading-snug tracking-tight text-brand sm:text-5xl sm:leading-tight">
            {t("hero.title")}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-brand/85 sm:text-xl">
            {t("hero.subtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center rounded-2xl bg-brand px-6 py-4 text-base font-semibold text-cream transition-colors hover:bg-brand-hover sm:text-lg"
            >
              {t("hero.becomeDonor")}
            </Link>

            <Link
              href="/request"
              prefetch={false}
              className="inline-flex items-center justify-center rounded-2xl bg-urgent px-6 py-4 text-base font-semibold text-cream transition-colors hover:bg-urgent-hover sm:text-lg"
            >
              {t("hero.requestBlood")}
            </Link>
          </div>

          <p className="mt-4 text-sm text-brand/75">{t("hero.urgentNote")}</p>
        </div>
      </section>

      {/* Impact Counter */}
      <section className="mt-12 sm:mt-16" aria-labelledby="impact-heading">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand/75">
              {t("impact.eyebrow")}
            </p>
            <h2
              id="impact-heading"
              className="mt-1 text-2xl font-bold text-brand sm:text-3xl"
            >
              {t("impact.heading")}
            </h2>
          </div>
        </div>

        <div className="space-y-6">
          <ImpactCounter />

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <div className="rounded-3xl border border-cream-border bg-cream-soft p-6">
              <p className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
                {t("impact.areasValue")}
              </p>
              <p className="mt-2 text-base font-semibold text-brand sm:text-lg">
                {t("impact.areasLabel")}
              </p>
              <p className="mt-1 text-sm text-brand/75">{t("impact.areasSub")}</p>
            </div>
            <div className="rounded-3xl border border-cream-border bg-cream-soft p-6">
              <p className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
                {t("impact.bloodTypesValue")}
              </p>
              <p className="mt-2 text-base font-semibold text-brand sm:text-lg">
                {t("impact.bloodTypesLabel")}
              </p>
              <p className="mt-1 text-sm text-brand/75">{t("impact.bloodTypesSub")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (3 steps) */}
      <section className="mt-14 sm:mt-20" aria-labelledby="how-heading">
        <p className="text-sm font-semibold tracking-wide text-brand/75">
          {t("howItWorks.eyebrow")}
        </p>
        <h2
          id="how-heading"
          className="mt-1 text-2xl font-bold text-brand sm:text-3xl"
        >
          {t("howItWorks.heading")}
        </h2>
        <p className="mt-2 text-base text-brand/80 sm:text-lg">
          {t("howItWorks.subheading")}
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-3 sm:gap-6">
          {steps.map((step) => (
            <article
              key={step.number}
              className="flex flex-col rounded-3xl border border-cream-border bg-cream-soft p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cream-border bg-cream text-brand">
                  {step.icon}
                </span>
                <span className="rounded-full border border-cream-border bg-cream px-3 py-1 text-xs font-semibold text-brand/80">
                  {t("howItWorks.stepLabel", { number: step.number })}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-brand sm:text-xl">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-brand/80">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy & Trust */}
      <section className="mt-14 rounded-3xl border border-cream-border bg-cream-soft p-6 sm:mt-20 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cream-border bg-cream text-brand">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand sm:text-xl">
              {t("trust.title")}
            </h2>
            <p className="mt-1.5 text-base leading-relaxed text-brand/80">
              {t("trust.description")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

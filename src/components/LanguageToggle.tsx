"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function LanguageToggle() {
  const locale = useLocale();
  const t = useTranslations("header");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLocale(nextLocale: "en" | "ne") {
    if (nextLocale === locale) return;

    // Persist choice in a cookie read by src/i18n/request.ts
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=${ONE_YEAR_SECONDS}; SameSite=Lax`;

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label={t("langSwitchLabel")}
      className="inline-flex items-center rounded-full border border-cream-border bg-cream-soft p-1"
    >
      <button
        type="button"
        onClick={() => switchLocale("en")}
        disabled={isPending}
        aria-pressed={locale === "en"}
        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
          locale === "en"
            ? "bg-brand text-cream"
            : "text-brand hover:bg-cream-border/50"
        }`}
      >
        {t("langEn")}
      </button>
      <button
        type="button"
        onClick={() => switchLocale("ne")}
        disabled={isPending}
        aria-pressed={locale === "ne"}
        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
          locale === "ne"
            ? "bg-brand text-cream"
            : "text-brand hover:bg-cream-border/50"
        }`}
      >
        {t("langNe")}
      </button>
    </div>
  );
}

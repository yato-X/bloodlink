import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { LanguageToggle } from "./LanguageToggle";

export async function Header() {
  const t = await getTranslations("header");

  return (
    // Keep header cream so it blends seamlessly with the logo background
    <header className="border-b border-cream-border bg-cream">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/brand/logo.svg"
            alt={t("logoAlt")}
            width={52}
            height={52}
            className="h-12 w-12 shrink-0 rounded-xl sm:h-13 sm:w-13"
          />
          <div className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-brand group-hover:text-brand-hover sm:text-xl">
              {t("brandName")}
            </span>
            <span className="block text-xs font-medium text-brand/75 sm:text-sm">
              {t("projectBy")}
            </span>
          </div>
        </Link>

        <LanguageToggle />
      </div>
    </header>
  );
}

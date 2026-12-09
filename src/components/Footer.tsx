import { getTranslations } from "next-intl/server";

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="border-t border-cream-border bg-cream py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-center text-sm text-brand/80 sm:flex-row sm:px-6 sm:text-left">
        <p className="font-medium">{t("org")}</p>
        <p>{t("areas")}</p>
      </div>
    </footer>
  );
}

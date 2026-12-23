"use client";

import { useLocale } from "./LocaleProvider";

type LanguageToggleProps = {
  className?: string;
};

export function LanguageToggle({ className = "" }: LanguageToggleProps) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-lg border border-current/25 text-xs font-medium ${className}`}
      role="group"
      aria-label={t.lang.switchTo}
    >
      <button
        type="button"
        className={`px-2.5 py-2 transition-colors duration-200 ${
          locale === "es"
            ? "bg-current/15"
            : "opacity-75 hover:opacity-100"
        }`}
        aria-pressed={locale === "es"}
        onClick={() => setLocale("es")}
      >
        {t.lang.es}
      </button>
      <button
        type="button"
        className={`px-2.5 py-2 transition-colors duration-200 ${
          locale === "en"
            ? "bg-current/15"
            : "opacity-75 hover:opacity-100"
        }`}
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        {t.lang.en}
      </button>
    </div>
  );
}

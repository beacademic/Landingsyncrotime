"use client";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.syncrotime.com";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { UNIVERSITY_CONTENT, universityPath, type Locale } from "@/lib/universityPage";
import { ARTICLES, articlePath } from "@/lib/articles";
import { SOCIAL_LINKS } from "@/lib/social";

const SOCIAL = [
  { name: "LinkedIn", href: SOCIAL_LINKS.linkedin, path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" },
  { name: "Instagram", href: SOCIAL_LINKS.instagram, path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm5.5-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" },
  { name: "Facebook", href: SOCIAL_LINKS.facebook, path: "M14 8V6a1 1 0 0 1 1-1h2V1h-3a5 5 0 0 0-5 5v2H6v4h3v10h4V12h3l1-4z" },
] as const;

const PRODUCT_LINE: Record<string, { tagline: string; by: string }> = {
  es: { tagline: "Generador de horarios escolares y universitarios", by: "Un producto de" },
  en: { tagline: "School and university timetable generator", by: "A product by" },
  pt: { tagline: "Gerador de horários escolares e universitários", by: "Um produto da" },
};

interface LandingFooterProps {
  locale: string;
}

export function LandingFooter({ locale }: LandingFooterProps) {
  const t = useTranslations("landing.footer");
  const tNav = useTranslations("landing.nav");

  const product = PRODUCT_LINE[locale] ?? PRODUCT_LINE.es;

  const languages = [
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "pt", label: "Português", flag: "🇧🇷" },
  ];

  return (
    <footer className="bg-white dark:bg-[#1C1C1E] border-t border-black/5 dark:border-white/10 text-[#515154] dark:text-[#A1A1A6] text-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link href={`/${locale}/`} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white dark:bg-[#2C2C2E] border border-black/5 dark:border-white/10 shadow-sm p-1.5 flex items-center justify-center flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="SyncroTime Logo"
                  width={22}
                  height={22}
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-white font-heading">
                Syncro<span className="text-[#0066CC] dark:text-[#52A6FF]">Time</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6] max-w-md leading-relaxed" style={{ textWrap: "pretty" }}>
              {t("description")}
            </p>

            {/* SyncroEdu es la oferta de BE Academic para colegios de Chile; solo en español. */}
            {locale === "es" && (
              <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6] max-w-md leading-relaxed">
                ¿Colegio en Chile? Para validar la regla 65/35 y las horas PIE, conozca{" "}
                <a href="https://beacademics.com/syncroedu/" className="font-semibold text-[#0066CC] dark:text-[#52A6FF] underline underline-offset-2">
                  SyncroEdu
                </a>
                .
              </p>
            )}

            <ul className="flex items-center gap-4 pt-1" aria-label="BE Academic">
              {SOCIAL.map((red) => (
                <li key={red.name}>
                  <a
                    href={red.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`BE Academic en ${red.name}`}
                    title={`BE Academic en ${red.name}`}
                    className="inline-flex hover:text-[#007AFF] dark:hover:text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">
                      <path d={red.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex items-center gap-2">
              <Globe size={14} className="text-[#0066CC] dark:text-[#52A6FF]" />
              <span className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">{t("language")}:</span>
              <div className="flex items-center gap-2">
                {languages.map((lang) => (
                  <Link
                    key={lang.code}
                    href={`/${lang.code}/`}
                    className={`px-2.5 py-0.5 rounded-full text-xs transition-colors ${
                      lang.code === locale
                        ? "bg-[#007AFF]/10 text-[#0066CC] dark:text-[#52A6FF] font-bold border border-[#007AFF]/25"
                        : "text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white"
                    }`}
                  >
                    {lang.flag} {lang.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-white mb-4">
              {t("navTitle")}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href={`/${locale}/#caracteristicas`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {tNav("features")}
                </a>
              </li>
              <li>
                <a href={`/${locale}/#beneficios`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {tNav("comparison")}
                </a>
              </li>
              <li>
                <a href={`/${locale}/#como-funciona`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {tNav("howItWorks")}
                </a>
              </li>
              <li>
                <a href={`/${locale}/#precios`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {tNav("pricing")}
                </a>
              </li>
              <li>
                <a href={`/${locale}/#faq`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {tNav("faq")}
                </a>
              </li>
              {locale in UNIVERSITY_CONTENT && (
                <li>
                  <Link href={universityPath(locale as Locale)} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                    {UNIVERSITY_CONTENT[locale as Locale].navLabel}
                  </Link>
                </li>
              )}
              {ARTICLES.filter((a) => a.locale === locale).map((a) => (
                <li key={a.slug}>
                  <Link href={articlePath(a)} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                    {a.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal & Auth */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-white mb-4">
              {t("legalTitle")}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href={`/${locale}/terms/`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {t("terms")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/privacy/`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/refunds/`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {t("refunds")}
                </Link>
              </li>
              <li>
                <Link href={`${APP_URL}/${locale}/login`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {t("login")}
                </Link>
              </li>
              <li>
                <Link href={`${APP_URL}/${locale}/register`} className="hover:text-[#007AFF] dark:hover:text-white transition-colors">
                  {t("register")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-black/5 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
          <p>© {new Date().getFullYear()} SyncroTime. {t("rights")}</p>
          <p className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
            {product.tagline} • {product.by}{" "}
            <a href="https://beacademics.com/" className="underline underline-offset-2 hover:text-[#007AFF]">
              BE Academic
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

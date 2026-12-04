import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, SITE_URL } from "@/lib/site";
import { LocaleShell } from "@/components/LocaleShell";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    alternates: {
      canonical: `${SITE_URL}${locale === "en" ? "" : `/${locale}`}`,
      languages: {
        en: SITE_URL,
        ja: `${SITE_URL}/ja`,
        ko: `${SITE_URL}/ko`,
        es: `${SITE_URL}/es`,
        "x-default": SITE_URL,
      },
    },
    openGraph: { locale: locale === "en" ? "en_US" : locale },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LocaleShell locale={locale}>{children}</LocaleShell>;
}

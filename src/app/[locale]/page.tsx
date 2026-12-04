import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Factory, Stethoscope, Search, Globe2, Languages, BadgeDollarSign } from "lucide-react";
import { isLocale, SITE_URL, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { services, getServiceText } from "@/lib/services";
import { ContactCta } from "@/components/ContactCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    alternates: { canonical: `${SITE_URL}${locale === "en" ? "" : `/${locale}`}` },
  };
}

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const base = `/${locale}`;
  const iconMap = { factory: Factory, doctor: Stethoscope, supplier: Search };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ChinaBuddy",
    url: SITE_URL,
    description: t(locale, "hero.subtitle"),
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}${base}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-blue-50 via-white to-white dark:from-blue-950/30 dark:via-zinc-950 dark:to-zinc-950 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-900 bg-white dark:bg-zinc-900 px-4 py-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
            </span>
            {t(locale, "hero.badge")}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6">
            {t(locale, "hero.title")}
          </h1>
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10">
            {t(locale, "hero.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={`${base}/services`} className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
              {t(locale, "hero.primary")} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#how-it-works" className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 px-7 py-3.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
              {t(locale, "hero.secondary")}
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-blue-600" />{t(locale, "hero.trust1")}</span>
            <span className="flex items-center gap-2"><Languages className="h-4 w-4 text-blue-600" />{t(locale, "hero.trust2")}</span>
            <span className="flex items-center gap-2"><BadgeDollarSign className="h-4 w-4 text-blue-600" />{t(locale, "hero.trust3")}</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">{t(locale, "services.title")}</h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">{t(locale, "services.subtitle")}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Link
                  key={service.slug}
                  href={`${base}/services/${service.slug}`}
                  className="group flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-800 transition-all"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {getServiceText(service, "title", locale)}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">
                    {getServiceText(service, "excerpt", locale)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {t(locale, "services.learn")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 sm:py-24 bg-zinc-50 dark:bg-zinc-900 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">{t(locale, "how.title")}</h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">{t(locale, "how.subtitle")}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold mb-4">{n}</div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{t(locale, `how.step${n}.title`)}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{t(locale, `how.step${n}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactCta locale={locale} />
        </div>
      </section>
    </>
  );
}

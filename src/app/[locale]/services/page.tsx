import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Factory, Stethoscope, Search } from "lucide-react";
import { isLocale, SITE_URL, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { services, getServiceText } from "@/lib/services";
import { ContactCta } from "@/components/ContactCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: { canonical: `${SITE_URL}/${locale}/services` } };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const base = `/${locale}`;
  const iconMap = { factory: Factory, doctor: Stethoscope, supplier: Search };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center mb-14">
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">{t(locale, "services.title")}</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">{t(locale, "services.subtitle")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = iconMap[service.icon];
          return (
            <article key={service.slug} className="flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-2 bg-blue-600" />
              <div className="flex flex-col flex-1 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mb-6">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                  {getServiceText(service, "title", locale)}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1 mb-6">
                  {getServiceText(service, "description", locale)}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.includes.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      {item[locale]}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`${base}/services/${service.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-900 hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-colors"
                >
                  {t(locale, "services.learn")} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-20">
        <ContactCta locale={locale} id="contact" />
      </div>
    </div>
  );
}

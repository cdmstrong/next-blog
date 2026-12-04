import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Factory, Stethoscope, Search } from "lucide-react";
import { isLocale, LOCALES, SITE_URL, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { services, getService } from "@/lib/services";
import { ContactCta } from "@/components/ContactCta";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const service of services) {
      params.push({ locale, slug: service.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const service = getService(slug);
  if (!service) return {};
  const title = service.title[locale];
  const desc = service.excerpt[locale];
  const path = `${SITE_URL}/${locale}/services/${slug}`;
  return {
    title,
    description: desc,
    keywords: service.keywords,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        LOCALES.map((l) => [l, `${SITE_URL}/${l}/services/${slug}`])
      ),
    },
    openGraph: { title: `${title} | ChinaBuddy`, description: desc, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description: desc },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const service = getService(slug);
  if (!service) notFound();

  const base = `/${locale}`;
  const iconMap = { factory: Factory, doctor: Stethoscope, supplier: Search };
  const Icon = iconMap[service.icon];
  const colorClass: Record<string, string> = {
    blue: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
    rose: "bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400",
    amber: "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400",
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title[locale],
    description: service.description[locale],
    provider: { "@type": "Organization", name: "ChinaBuddy", url: SITE_URL },
    areaServed: "China",
    url: `${SITE_URL}/${locale}/services/${slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Link href={`${base}/services`} className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8 group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          {t(locale, "service.back")}
        </Link>

        <header className="mb-12">
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl mb-6 ${colorClass[service.color]}`}>
            <Icon className="h-7 w-7" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 leading-tight">
            {service.title[locale]}
          </h1>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {service.description[locale]}
          </p>
        </header>

        {/* What's included */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">{t(locale, "service.includes")}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.includes.map((item, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                <Check className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5" />
                <span className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{item[locale]}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Process */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">{t(locale, "service.process")}</h2>
          <div className="space-y-4">
            {service.steps.map((step, i) => (
              <div key={i} className="flex gap-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">{step.title[locale]}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{step.desc[locale]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">{t(locale, "service.faq")}</h2>
          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <details key={i} className="group rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
                <summary className="cursor-pointer font-medium text-zinc-900 dark:text-zinc-100 list-none flex items-center justify-between">
                  {faq.q[locale]}
                  <span className="text-zinc-400 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{faq.a[locale]}</p>
              </details>
            ))}
          </div>
        </section>

        <ContactCta locale={locale} />
      </div>
    </>
  );
}
